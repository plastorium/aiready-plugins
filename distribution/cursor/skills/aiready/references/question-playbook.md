# Question playbook

The questions people actually ask, the skill that owns each, the tools that
answer it today and the limit to say out loud. Tools are discovered at
runtime; this table is a snapshot. Follow
each result's `next` hints rather than chaining further reads by default.

| Question | Skill | Tools (in order) | Say plainly |
| --- | --- | --- | --- |
| Do AI chats mention my brand, and for which questions? | review-my-performance | `visibility` (summary, then engines and answers) | tools label mentions and list positions, not "recommended"; report a mention rate with its denominator per engine and source (web vs API) |
| Where do I stand against competitors in my niche? | compare-competitors | `compare` if listed, otherwise `aiready compare`, `visibility` (answers) | the ranking covers the named cohort only; nulls are unknown |
| Which topics do I lead, and where do competitors lead? | compare-competitors | `visibility` (topics), `compare` if listed, otherwise `aiready compare` (overall only) | the topics view gives the brand's own per-topic rate and change; no tool maps answers to topics, so the per-topic competitor leader is not available in chat |
| What should I improve first, and why? | plan-improvements | `next_steps` | order by the saved `priorityLevel`; benefit is a hypothesis |
| How many Yelp or Google reviews would make me competitive? | compare-competitors | `compare` if listed, otherwise `aiready compare` | counts carry no platform and the business's own count is not returned; a benchmark is not a threshold |
| What have competitors changed in the last month? | report-changes | `visibility` (history), `compare` if listed, otherwise `aiready compare` for two scans | no competitor-activity history exists in chat; only differences between two dated measurements, never their actions or intent |
| Which recommended tasks are still open? | plan-improvements | `next_steps` | a report's recommendations are historical; live status comes from `next_steps` |
| Have our completed improvements produced a measurable change? | report-changes | `did_it_work`, `visibility` (topics) | five separate answers: done, no longer flagged, changed on the comparable subset, enough data, cause (never) |
| What does AI say about us, and is it right? | review-my-performance | `visibility` (answers), `business_profile` | separate a wrong fact in an answer from a wrong fact in the profile |
| Is AIReady looking at the right business, place and rivals? | understand-my-business | `business_profile`, `competitors` if listed, otherwise `aiready competitors`, `measure_plan` | review profile facts, topics and questions in chat, and manage competitors in the CLI |
| Reword, add, approve, switch off or delete a question AI is asked in each scan | run-a-scan | `prompts`, then `prompts_add`, `prompts_approve`, `prompts_edit`, `prompts_retire`, `prompts_restore` or `prompts_delete` (topic assignment and deletion ask first) | repeat the result's comparability sentence (N of the M questions asked now stay as they are, against the current prompts); a reworded question starts a new history |
| Explain the report I was sent. | report-changes | `reports` | a report is frozen at its date; reading it is not project access |
| Make a report for last month / for my client. | report-changes | `reports`, `aiready project-report-create`, `aiready project-report-narrative` | reuse a fitting report first; it is frozen at its date; publishing shares nothing |
| Share the report with someone / stop sharing it. | report-changes | `reports` (`view: "access"`), `report_share`, `report_unshare` | only the person confirms a share, signed in on the AIReady page, which shows the link once for them to send; AIReady sends no email; withdrawing does not recall a copy already read |
| What does it cost? Is it free? | aiready | `whoami`, `measure_plan` (if a business exists) | explain what uses quota or credits and how it fits their plan (reading and setup use none); plan and price details are on the web app; never sell |
| Run a new check / check every week. | run-a-scan | `measure` (starts at once; its `effect` carries what ran and the cost), `measure_status`; `measure_plan` only for a cost or blocker question | uses credits if the organization pays in credits, and nothing from the scan quota (only scheduled runs use it); weekly or monthly cadence cannot be set from chat |

## Iterative journey

AIReady improves the picture in bounded rounds: initial business evidence →
first discovery → competitor and topic refinement → wider question coverage →
improvements → repeated measurement. Each round stops at the budget the person
authorized. When a round ends, say what it covered, what was deliberately
left out ("directions not yet explored") and which next round would close the
biggest gap — as a suggestion, not a started job.

## Questions worth asking (at most three, only when they change something)

| Ask only when… | Example, with a proposed value |
| --- | --- |
| several businesses match and the answer differs between them | "Rose City Plumbing (Portland) or Rose City Drains (Salem)?" |
| the business identity is uncertain before a first analysis | "I'll treat this as a residential plumber in Portland — correct?" |
| a measurement's scope choice changes cost or what can be concluded | "Standard scan of the saved 24 questions, at most 40 credits — go ahead?" |
| a competitor cohort choice changes the conclusion | "Compare with the 5 local plumbers, or include national chains?" |

Do not ask for location, phone, hours, directory profiles or competitors
unless the business type and the question need them (see
understand-my-business/references/business-types.md).
