---
name: report-changes
description: Explains changes between AIReady measurements and helps the user read, share, or revoke access to saved reports.
---

# Report changes

Read the [shared guidance](../aiready/references/core-rules.md). Use `reports` to find a saved report by title, then check the returned dates against the requested period. Resolve multiple matches before sharing. For live measurement changes, use the history view of `visibility` with the requested dates in the business's timezone. Use `progress` for current progress and label the time window it returns. Show the shared measured subset, meaningful changes, and any limits to comparison.

To share externally, use `report_share` only on request for the exact report and recipient. Direct the user to the returned approval page. They receive an invitation link to send after approving. Use `report_unshare` for a requested revocation, after confirming the intended recipient, link, or share. Explain which access changed and whether a saved copy still exists.
