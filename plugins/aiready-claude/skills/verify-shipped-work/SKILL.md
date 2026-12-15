---
name: verify-shipped-work
description: Checks whether an AIReady plan task was recorded, whether the issue remains, and how comparable measurements changed.
---

# Verify shipped work

Read the [shared guidance](../aiready/references/core-rules.md). Use `next_steps` to find the exact task in the open, done, or verified results. Use `task_changes` for the event history. For a done task awaiting verification, identify the target in its verification details and use `measure_status` to check whether that measurement has run.

If the person asks for an earlier recheck, price the targeted checks with `measure_plan`. Ask them to approve that scope and cost before starting. Use `measure` only for the authorized scope and checks, follow any returned approval, and check the run with `measure_status`. If the available tools cannot target the relevant check, explain what will verify it and when.

Use `did_it_work` once suitable evidence is available, with the selected task's actual go-live date as the since argument. Ask for the date if it is unclear. Report separately whether the change was recorded, whether the issue is still observed, and what measured visibility did. Include comparable questions, dates, engines, and locations. Label unavailable checks as unmeasured and describe metric changes as observed outcomes.
