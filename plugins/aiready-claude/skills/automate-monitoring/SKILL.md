---
name: automate-monitoring
description: Reviews or updates recurring AIReady scans and explains the current monitoring schedule, scope, and cost.
---

# Automate monitoring

Read the [shared guidance](../aiready/references/core-rules.md). Find the business and use `measure_status` to check recent runs and `measure_plan` for schedule choices, cost, and allowance. Ask what to measure and how often if the schedule is ambiguous.

Use `measure_schedule` for explicitly requested daily UTC time slots or to stop the schedule. Convert local times to UTC for the relevant date and explain that fixed UTC slots can shift locally with daylight saving. Daily slots can replace an existing cycle and increase credit use. Explain the replacement and cost before creating daily slots, and report the resulting frequency and cost. For a weekly or monthly request, preserve the existing cadence and direct the person to AIReady. Follow any approval the tool returns. For webhooks or custom delivery, direct the person to the corresponding part of AIReady if the tool returns a page for it.
