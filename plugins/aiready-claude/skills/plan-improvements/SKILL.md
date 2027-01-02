---
name: plan-improvements
description: Prioritize, implement and verify AIReady plan tasks.
disable-model-invocation: true
---

# Plan improvements

Read the [shared guidance](../aiready/references/core-rules.md). Use `next_steps` to find the available recommendations, accepted work, or evidence behind an item. Describe what was observed, why it matters to the business, how much evidence supports it, and what a focused improvement would change.

Use `brief` for the improvement brief that applies to the selected task. Use `task_update` to accept an existing task, `step_update` when the person wants to skip or reopen a step or mark it irrelevant, and `task_add` to record requested work. Report whether an item is recommended, accepted, or done. Treat expected gains as hypotheses, and use the AIReady Plan for details such as ownership when they are outside the exposed tools.

For requested completion, ask for missing evidence such as the published page or change summary. Attach evidence supported by `task_update` and report the saved status. Use `task_changes` for the event history. For a done task awaiting verification, identify the target in its verification details and use `measure_status` to check whether that measurement has run.

If the person asks for an earlier recheck, price the targeted checks with `measure_plan`. Ask them to approve that scope and cost before starting. Use `measure` only for the authorized scope and checks, follow any returned approval, and check the run with `measure_status`. If the available tools cannot target the relevant check, explain what will verify it and when.

Use `did_it_work` once suitable evidence is available, with the selected task's actual go-live date as the since argument. Ask for the date if it is unclear. Report separately whether the change was recorded, whether the issue is still observed, and what measured visibility did. Include comparable questions, dates, engines, and locations. Label unavailable checks as unmeasured and describe metric changes as observed outcomes.
