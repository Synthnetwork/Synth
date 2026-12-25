import{a as Z}from"./c-F4USQCMG.js";import{a as J}from"./c-UNO6PMSK.js";import{B as I,C as R,D as A,E as F,F as P,G as L,H as z,I as $,J as B,M as j,u as N,w as S,x as D,z as O}from"./c-H22F2TEF.js";import{c as X,d as q,l as G,m as b,n as C,o as w,p as E,q as f,r as g,s as y}from"./c-TKX7TIBB.js";import{a as _}from"./c-QUSS6PAF.js";import{A as Q,J as V,P as Y,e as k,f as M,h as W,y as H}from"./c-EPLIPIT5.js";import{b as K}from"./c-QD5JF32L.js";import{b as t}from"./c-WYA3SCOG.js";import{j as x}from"./c-WOWDUCZ3.js";import{oa as U}from"./c-MOTSVLS2.js";import{a as oe,b as ne}from"./c-2CTPSTU7.js";import{e as T}from"./c-WVX3PNMJ.js";var d=T(oe(),1),e=T(ne(),1);var ee=class extends d.Component{static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(o,n){this.props.onError(o)}componentDidUpdate(o){o.resetKey!==this.props.resetKey&&this.state.hasError&&this.setState({hasError:!1})}render(){return this.state.hasError?null:this.props.children}constructor(...o){super(...o),this.state={hasError:!1}}};function Me(r,o){let n=Number(r);if(!Number.isFinite(n)||n===0)return r;let i=o!=null?n/10**o:n;return i>=1e3?new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(i):i>=1?new Intl.NumberFormat("en-US",{maximumFractionDigits:4}).format(i):i>=1e-4?new Intl.NumberFormat("en-US",{maximumFractionDigits:6}).format(i):new Intl.NumberFormat("en-US",{maximumSignificantDigits:4}).format(i)}function We({address:r,caip2:o,config:n}){for(let i of n.currencies){let a=i.chains.find((s=>s.caip2===o&&s.address.toLowerCase()===r.toLowerCase()));if(a)return{symbol:i.symbol.toUpperCase(),decimals:a.decimals}}return{symbol:r,decimals:void 0}}function He(r,o){let n=o[r];return n?.displayName??n?.display_name??r}function Qe(r,o){return r.chains.filter((n=>n.can_be_relay_deposit_source===!0)).map((n=>{let i=o.chains[n.caip2];return i?{caip2:n.caip2,displayName:i.displayName,iconUrl:i.iconUrl,vmType:i.vmType,currencyAddress:n.address,currencyDecimals:n.decimals}:null})).filter((n=>n!==null))}function Ve(r,o){if(!r.chains[o.destinationChain])return`Unsupported destination chain: "${o.destinationChain}". Check that the chain is in CAIP-2 format (e.g. "eip155:8453") and is supported for deposit addresses.`;let n=o.destinationCurrency.toLowerCase();return r.currencies.some((i=>i.chains.some((a=>a.caip2===o.destinationChain&&a.address.toLowerCase()===n))))?null:`Unsupported destination currency "${o.destinationCurrency}" on chain "${o.destinationChain}". Check that this token address is supported on the specified chain.`}var ie=new Set(["ROUTE_UNAVAILABLE","UNEXPECTED_STATE","TIMEOUT_WAITING_FOR_NEXT_ORDER","TIMEOUT_ORDER_COMPLETION","DEPOSIT_FAILED","DEPOSIT_REFUNDED","USER_EXITED","AMOUNT_TOO_LOW","INSUFFICIENT_LIQUIDITY","UNSUPPORTED_CHAIN","UNSUPPORTED_CURRENCY","UNSUPPORTED_ROUTE","NO_SWAP_ROUTES_FOUND","NO_INTERNAL_SWAP_ROUTES_FOUND","NO_QUOTES","SANCTIONED_WALLET_ADDRESS","REFUND_WALLET_CREATION_FAILED","DEPOSIT_ADDRESSES_NOT_ENABLED","NOT_AUTHENTICATED"]);function te(r){return ie.has(r)}function Ye(r){return te(r)?r:"UNKNOWN_ERROR"}var Ke=({trackingUrl:r,onViewBlockExplorer:o,onClose:n})=>{let i=r&&o?()=>{o(),window.open(r,"_blank","noopener,noreferrer")}:void 0;return(0,e.jsx)(_,{icon:H,iconVariant:"subtle",title:"Transfer in progress",subtitle:"Your deposit was received and the transfer is now processing.",showClose:!0,onClose:n,secondaryCta:i?{label:"View on block explorer \u2197",onClick:i}:void 0,watermark:!1,children:(0,e.jsxs)(G,{children:[(0,e.jsxs)(b,{children:[(0,e.jsx)(C,{$status:"done",children:(0,e.jsx)(k,{size:14,color:"var(--privy-color-icon-success)",strokeWidth:2})}),(0,e.jsx)(E,{children:"Deposit received"})]}),(0,e.jsx)(w,{}),(0,e.jsxs)(b,{children:[(0,e.jsx)(C,{$status:"active",children:(0,e.jsx)(se,{})}),(0,e.jsx)(E,{children:"Bridging"})]}),(0,e.jsx)(w,{}),(0,e.jsxs)(b,{children:[(0,e.jsx)(C,{$status:"pending"}),(0,e.jsx)(E,{children:"Funds arrived"})]})]})})},se=t.span`
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid var(--privy-color-foreground-3);
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;function ae({address:r,onClick:o}){let[n,i]=(0,d.useState)(!1);return(0,e.jsx)(e.Fragment,{children:n?(0,e.jsx)(de,{onClick:()=>i(!1),style:{marginTop:"1.5rem"},children:(0,e.jsx)(Z,{url:r,size:312,hideLogo:!0})}):(0,e.jsxs)(le,{title:"Click to copy address",onClick:o,style:{marginTop:"1.5rem"},children:[(0,e.jsxs)(ce,{children:[(0,e.jsx)(me,{children:"Deposit address"}),(0,e.jsx)(pe,{children:r})]}),(0,e.jsx)(ue,{children:(0,e.jsx)(he,{type:"button",onClick:a=>{a.stopPropagation(),i(!0)},children:(0,e.jsx)(V,{size:16,color:"var(--privy-color-icon-muted)"})})})]})})}var de=t.div`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  overflow: hidden;
`,le=t.div`
  display: flex;
  border-radius: var(--privy-border-radius-md);
  background: var(--privy-color-background-clicked);
  padding: 1rem;
  cursor: pointer;
  gap: 0.5rem;
`,ce=t.div`
  flex: 1;
  min-width: 0;
  text-align: left;
`,me=t.div`
  font-size: 0.75rem;
  color: var(--privy-color-icon-muted);
  line-height: 1rem;
  margin-bottom: 0.25rem;
`,pe=t.div`
  word-break: break-all;
  font-size: 0.875rem;
  font-family: ui-monospace, monospace;
  font-weight: 500;
  line-height: 1.375rem;
  color: var(--privy-color-foreground);
`,ue=t.div`
  width: 1.5rem;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  padding-top: 0.25rem;
`,he=t.button`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: none;
    background: transparent;
    cursor: pointer;
    outline: none;
    box-shadow: none;
    border-radius: var(--privy-border-radius-xs);

    &:hover {
      background: var(--privy-color-background);
    }

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`,re=r=>/^0x/i.test(r)||r.length>16;function fe({quote:r,selectedCurrency:o,selectedChain:n,destinationSymbol:i,destinationChainName:a,destinationAsset:s}){let[u,h]=(0,d.useState)(!1),l=o.symbol.toUpperCase(),c=n.displayName,m=(0,d.useRef)(null);return(0,e.jsxs)(ge,{children:[(0,e.jsxs)(ye,{onClick:(0,d.useCallback)((()=>{let p=document.getElementById("privy-modal-content");p&&(m.current&&clearTimeout(m.current),p.style.transition="none",m.current=setTimeout((()=>{p.style.transition="",m.current=null}),160)),h((v=>!v))}),[]),children:[(0,e.jsxs)(ve,{children:[o.logoURI&&(0,e.jsx)(X,{src:o.logoURI,alt:l,style:{width:"2rem",height:"2rem"}}),n.iconUrl&&(0,e.jsx)(be,{src:n.iconUrl,alt:c})]}),(0,e.jsxs)(Ce,{children:[(0,e.jsx)(Ee,{children:"You send"}),(0,e.jsxs)(xe,{children:[l," on ",c]})]}),(0,e.jsx)(ke,{children:(0,e.jsx)(u?W:M,{size:16})})]}),(0,e.jsx)(Ue,{$expanded:u,children:(0,e.jsx)(Ne,{children:(0,e.jsxs)(_e,{children:[r.indicative_rate&&(0,e.jsxs)(f,{children:[(0,e.jsx)(g,{children:"Conversion rate"}),(0,e.jsxs)(y,{style:{display:"flex",alignItems:"center",gap:"0.25rem"},children:[U.formatConversionRate({rate:r.indicative_rate,sourceSymbol:l,destinationSymbol:i.toUpperCase()}),(0,e.jsx)(Se,{content:"Estimated rate based on current market conditions. Final execution price may vary depending on transfer size and routing."})]})]}),(0,e.jsxs)(f,{children:[(0,e.jsx)(g,{children:"Receive"}),(0,e.jsxs)(y,{children:[i&&!re(i)?i.toUpperCase():re(s)?x(s):s.toUpperCase(),a?` on ${a}`:""]})]}),r.slippage_bps!=null&&(0,e.jsxs)(f,{children:[(0,e.jsx)(g,{children:"Max slippage"}),(0,e.jsxs)(y,{children:[(r.slippage_bps/100).toFixed(1),"%"]})]}),r.refund_address&&(0,e.jsxs)(f,{children:[(0,e.jsx)(g,{children:"Refund address"}),(0,e.jsx)(y,{children:(0,e.jsx)(J,{value:r.refund_address,iconOnly:!0,iconSize:11,children:x(r.refund_address,4,4)})})]})]})})}),(0,e.jsxs)(we,{children:[(0,e.jsx)(Y,{size:16,color:"var(--privy-color-icon-muted)",style:{flexShrink:0}}),(0,e.jsxs)(Te,{children:["Only send ",(0,e.jsx)("strong",{children:l})," on ",(0,e.jsx)("strong",{children:c}),". Other assets may be lost."]})]})]})}var ge=t.div`
  border-radius: var(--privy-border-radius-md);
  border: 1px solid var(--privy-color-foreground-4);
  overflow: hidden;
`,ye=t.button`
  && {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--privy-color-foreground);
    outline: none;
    box-shadow: none;

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`,ve=t.span`
  position: relative;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
`,be=t(q)`
  && {
    position: absolute;
    top: -0.125rem;
    right: -0.25rem;
    width: 0.75rem;
    height: 0.75rem;
    box-sizing: content-box;
    border: 1.5px solid var(--privy-color-background);
    background-color: var(--privy-color-background);
  }
`,Ce=t.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,Ee=t.span`
  font-size: 0.75rem;
  color: var(--privy-color-foreground-3);
  line-height: 1rem;
`,xe=t.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
`,ke=t.span`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-clicked);
  color: var(--privy-color-foreground-3);
`,_e=t.div`
  display: flex;
  flex-direction: column;
  padding: 0 1rem 0.75rem;

  & > * {
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--privy-color-foreground-4);
  }

  & > *:last-child {
    border-bottom: none;
  }
`,we=t.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0.75rem 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--privy-border-radius-sm);
  background: var(--privy-color-background-2);
`,Te=t.span`
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--privy-color-icon-muted);
  text-align: left;
`,Ue=t.div`
  display: grid;
  grid-template-rows: ${({$expanded:r})=>r?"1fr":"0fr"};
  transition: grid-template-rows 150ms ease-out;
`,Ne=t.div`
  overflow: hidden;
`;function Se({content:r}){let[o,n]=(0,d.useState)(!1),{refs:i,floatingStyles:a,context:s}=P({open:o,onOpenChange:n,placement:"top",whileElementsMounted:N,middleware:[S(6),O(),D({padding:8})]}),u=I(s,{move:!1,handleClose:j()}),h=L(s),{getReferenceProps:l,getFloatingProps:c}=z([u,h,A(s),F(s),$(s,{role:"tooltip"})]),{isMounted:m,styles:p}=B(s,{duration:150});return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("button",{ref:i.setReference,type:"button","aria-label":"More information about conversion rate",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"none",background:"none",color:"var(--privy-color-icon-muted)",cursor:"pointer"},...l(),children:(0,e.jsx)(Q,{size:14})}),m&&(0,e.jsx)(R,{root:document.getElementById("privy-modal-content")??void 0,children:(0,e.jsx)(De,{ref:i.setFloating,style:{...a,...p},...c(),children:r})})]})}var De=t.div`
  max-width: 13rem;
  padding: 0.5rem 0.625rem;
  border-radius: var(--privy-border-radius-sm, 0.375rem);
  background: var(--privy-color-foreground);
  color: var(--privy-color-background);
  font-size: 0.6875rem;
  line-height: 1rem;
  font-weight: 400;
  text-align: left;
  z-index: 10;
`,Xe=({quote:r,selectedCurrency:o,selectedChain:n,destinationSymbol:i,destinationChainName:a,destinationAsset:s,onBack:u,onClose:h})=>{let[l,c]=(0,d.useState)(!1),m=o?.symbol?.toUpperCase()??"funds",p=n?.displayName??"",v=async()=>{l||(await navigator.clipboard.writeText(r.deposit_address),c(!0),setTimeout((()=>c(!1)),2e3))};return(0,e.jsxs)(_,{title:`Send ${m}${p?` on ${p}`:""}`,subtitle:"Send funds to the address below. Conversion and routing handled by Relay.",showBack:!0,onBack:u,showClose:!0,onClose:h,watermark:!1,children:[(0,e.jsx)(fe,{quote:r,selectedCurrency:o,selectedChain:n,destinationSymbol:i,destinationChainName:a,destinationAsset:s}),(0,e.jsx)(ae,{address:r.deposit_address,onClick:v}),(0,e.jsx)(K,{style:{marginTop:"1rem",marginBottom:"0.5rem",...l?{backgroundColor:"var(--privy-color-icon-success)",borderColor:"var(--privy-color-icon-success)"}:{}},onClick:v,children:l?(0,e.jsxs)(e.Fragment,{children:["Copied ",(0,e.jsx)(k,{size:16,style:{marginLeft:"0.25rem"}})]}):"Copy address"}),(0,e.jsx)(Oe,{children:"Routing and bridging are handled by Relay. Privy does not control execution timing, liquidity, or transaction outcomes."})]})},Oe=t.p`
  && {
    margin: 0.5rem 0 0;
    font-size: 0.6875rem;
    line-height: 1.125rem;
    color: var(--privy-color-icon-muted);
    text-align: center;
  }
`;export{ee as a,Me as b,We as c,He as d,Qe as e,Ve as f,Ye as g,Ke as h,Xe as i};
