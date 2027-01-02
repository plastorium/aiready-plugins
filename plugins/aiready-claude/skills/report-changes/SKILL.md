---
name: report-changes
description: Interpret visibility, compare rivals and manage reports.
disable-model-invocation: true
---

# Report changes

Read the [shared guidance](../aiready/references/core-rules.md). Use `reports` to find a saved report by title, then check the returned dates against the requested period. Resolve multiple matches before sharing. For live measurement changes, use the history view of `visibility` with the requested dates in the business's timezone. Use `progress` for current progress and label the time window it returns. Show the shared measured subset, meaningful changes, and any limits to comparison.

To share externally, use `report_share` only on request for the exact report and recipient. Direct the user to the returned approval page. They receive an invitation link to send after approving. Use `report_unshare` for a requested revocation, after confirming the intended recipient, link, or share. Explain which access changed and whether a saved copy still exists.

Use `visibility` to see measured results and their history. Select its citations view for cited pages and domains. Use `publications` when the question is about coverage or sources and `reports` to find a shared or frozen report.

Lead with the measured result, then list its questions, sources, date range, and relevant locations. Explain what changed on a comparable set. Keep readiness, search ranking, AI mentions, and business outcomes distinct. When a provider or location was unmeasured, describe the gap and point to the available evidence or next check.

Use `competitors` for tracked businesses, suggestions, and businesses appearing in answers. Explain the evidence behind each suggestion and distinguish business rivals from publishers or marketplaces.

Use `compare` for available comparative evidence. Name the shared questions, engines, locations, and dates before ranking or describing change. Treat absent measurement separately from a measured absence. Use `competitor_measure_plan` before new paid work and `competitor_measure` only when requested. Report cost, status, and any approval.

Use `competitors_track` or `competitors_decline` only on an explicit decision. Report the updated list or refusal. For a registry correction without an available tool, point to the AIReady competitor view.
