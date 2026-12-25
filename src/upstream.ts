import Anthropic from '@anthropic-ai/sdk';
import type { Model } from './db.js';
import { env } from './env.js';
import { ApiError } from './util.js';

export type Msg = { role: 'system' | 'user' | 'assistant'; content: string };
export type Completion = { content: string; usage: { prompt_tokens: number; completion_tokens: number; total_tokens: number }; live: boolean };

/**
 * Most tokens a prompt can cost. The three models use byte-level BPE, where every token is at least one byte,
 * so UTF-8 bytes bound the text; the rest covers chat-template tokens around each message. Holds use this, so a
 * long or non-English message can never cost more than was reserved.
 */
export const promptBound = (msgs: Msg[]) => msgs.reduce((n, m) => n + Buffer.byteLength(m.content, 'utf8') + 8, 16);
export const estTokens = (msgs: Msg[]) => Math.ceil(msgs.reduce((n, m) => n + m.content.length, 0) / 4) + 4 * msgs.length;

let claude: Anthropic | undefined;

async function completeClaude(m: Model, messages: Msg[], maxTokens: number): Promise<Completion> {
  claude ??= new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, timeout: 120_000, maxRetries: 1 });
  const down = () => new ApiError(502, 'upstream_error', `${m.name} is unavailable right now. Try again shortly.`);
  const system = messages.filter((x) => x.role === 'system').map((x) => x.content).join('\n\n');
  const r = await claude.beta.messages.create({
    model: m.upstream_model,
    max_tokens: maxTokens,
    ...(system && { system }),
    messages: messages.filter((x) => x.role !== 'system').map((x) => ({ role: x.role as 'user' | 'assistant', content: x.content })),
    output_config: { effort: 'low' }, // chat: keeps thinking (billed as reply tokens) small inside max_tokens
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default', // a declined request is re-run on Anthropic's recommended model inside this call
  }).catch(() => null);
  // a refusal from the whole fallback chain produced no answer, so nothing is charged
  if (!r || r.stop_reason === 'refusal') throw down();
  const content = r.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');
  // top-level usage covers only the attempt that answered; a declined attempt before a fallback is billed too
  const parts = r.usage.iterations?.length ? r.usage.iterations : [r.usage];
  let prompt = 0, completion = 0;
  for (const u of parts) {
    prompt += u.input_tokens + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);
    completion += u.output_tokens;
  }
  return { content, usage: { prompt_tokens: prompt, completion_tokens: completion, total_tokens: prompt + completion }, live: true };
}

export const providerKey = (m: Model) => ({ anthropic: env.ANTHROPIC_API_KEY, openrouter: env.OPENROUTER_API_KEY })[m.provider];

export async function complete(m: Model, messages: Msg[], maxTokens: number): Promise<Completion> {
  const key = providerKey(m);
  if (key && m.provider === 'anthropic') return completeClaude(m, messages, maxTokens);
  if (!key) {
    // shortcut: offline echo so the app runs without a key; set OPENROUTER_API_KEY / ANTHROPIC_API_KEY for real answers
    const content = `[offline ${m.name}] ${messages.at(-1)?.content.slice(0, 200) ?? ''}`;
    const p = estTokens(messages), out = Math.ceil(content.length / 4);
    return { content, usage: { prompt_tokens: p, completion_tokens: out, total_tokens: p + out }, live: false };
  }
  const r = await fetch(env.OPENROUTER_URL, {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({ model: m.upstream_model, messages, max_tokens: maxTokens }),
    signal: AbortSignal.timeout(120_000), // a hung provider must not keep the user's credits on hold
  }).catch(() => null);
  if (!r?.ok) throw new ApiError(502, 'upstream_error', `${m.name} is unavailable right now. Try again shortly.`);
  const j: any = await r.json().catch(() => null);
  // OpenRouter can answer 200 with {error} and no choices; nothing was produced, so nothing is charged
  if (!j?.choices?.length) throw new ApiError(502, 'upstream_error', `${m.name} is unavailable right now. Try again shortly.`);
  const u = j.usage ?? {};
  const content = j.choices?.[0]?.message?.content ?? '';
  const prompt = u.prompt_tokens ?? estTokens(messages), completion = u.completion_tokens ?? Math.ceil(content.length / 4);
  return { content, usage: { prompt_tokens: prompt, completion_tokens: completion, total_tokens: prompt + completion }, live: true };
}
