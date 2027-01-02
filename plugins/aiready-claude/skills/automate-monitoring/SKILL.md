---
name: automate-monitoring
description: Run scans, manage questions and set up schedules or alerts.
disable-model-invocation: true
---

# Automate monitoring

Read the [shared guidance](../aiready/references/core-rules.md). Find the business and use `measure_status` to check recent runs and `measure_plan` for schedule choices, cost, and allowance. Ask what to measure and how often if the schedule is ambiguous.

Use `measure_schedule` for explicitly requested daily UTC time slots or to stop the schedule. Convert local times to UTC for the relevant date and explain that fixed UTC slots can shift locally with daylight saving. Daily slots can replace an existing cycle and increase credit use. Explain the replacement and cost before creating daily slots, and report the resulting frequency and cost. For a weekly or monthly request, preserve the existing cadence and direct the person to AIReady. Follow any approval the tool returns. For webhooks or custom delivery, direct the person to the corresponding part of AIReady if the tool returns a page for it.

Identify the business and requested scope. Use `measure_plan` on cost, allowances, or when scope is unclear. State the planned engines, questions, locations, and any exclusions or cost before asking for approval when required.

Use `measure` when the person asks to run a scan, `measure_status` to check the recorded run, and `measure_cancel` only for the explicitly selected run. For any proposal, show scope, cost and waiting questions verbatim and stop for approval, even at low cost. Only report runs the result says started. If asked about credits after cancellation, report the server's result, including that completed work is still charged where applicable.

Use `prompts` to review tracked or suggested scan questions. Use the appropriate tool for adding, approving, editing, rejecting, retiring, restoring, or deleting a question. Explain when an edit changes comparability or when a deletion is permanent. Obtain any approval the server requests. AIReady generates the first questions of a new business for approval; never write that first set yourself.
