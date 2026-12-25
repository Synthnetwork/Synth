import { all, tx } from './db.js';
import { act, adj, fmtQty, fmtUsd, modelName, unlock } from './ledger.js';
import { now } from './util.js';

/** Settle rentals and loans that reached their end. Safe to run any number of times. */
export async function runJobs(at = now()) {
  await tx(async (t) => {
    for (const r of await all(t, "SELECT * FROM rentals WHERE status='active' AND ends_at <= $1 FOR UPDATE", [at])) {
      await unlock(t, r.lender, r.model, r.qty - r.used, 'rent_return', r.id);
      await t.query("UPDATE rentals SET status='ended' WHERE id=$1", [r.id]);
      if (r.qty > r.used) await act(t, r.lender, 'rental', `${fmtQty(r.qty - r.used)} unused ${modelName(r.model)} came back from a rental`);
      if (r.offer_id.startsWith('lease:')) await act(t, r.renter, 'lease', `Lease ended: ${fmtQty(r.qty - r.used)} unused ${modelName(r.model)} expired`);
    }
    for (const l of await all(t, "SELECT * FROM loans WHERE status='active' AND due_at <= $1 FOR UPDATE", [at])) {
      await adj(t, l.borrower, 'USD', 0, -l.collateral, 'default', l.id); // borrower keeps the credits
      await adj(t, l.lender, 'USD', l.collateral, 0, 'default', l.id);
      await t.query("UPDATE loans SET status='defaulted' WHERE id=$1", [l.id]);
      await act(t, l.borrower, 'loan', `Loan past due: ${fmtUsd(l.collateral)} collateral went to the lender`);
      await act(t, l.lender, 'loan', `Borrower missed the due date: you received ${fmtUsd(l.collateral)} collateral`);
    }
  });
}
