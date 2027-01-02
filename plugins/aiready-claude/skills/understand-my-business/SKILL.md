---
name: understand-my-business
description: Set up a business, import sources and resolve conflicting facts.
disable-model-invocation: true
---

# Understand my business

Read the [shared guidance](../aiready/references/core-rules.md). Use `business_profile`, `business_facts`, `business_sources`, and `locations` to see the current profile and scope. Distinguish verified facts, suggestions awaiting a decision, and missing evidence.

Use `business_correct` for explicit profile edits. Use `services_review` and `services_decide` for suggested services, for "X is a kind of Y" and for services always sold together, and `topics_tracking` for tracked topics. Use `locations_update` or `business_locality_update` when the user asks to change measurement locations or business locality. Review outstanding cost or confirmation first. Show the before and after or the reason a change could not be applied.

Confirm the intended business and what material the person wants AIReady to use.

Use `business_material_add` for material the person provides, and `business_source_add` for a requested source URL. Before paid extraction, explain the returned cost and wait for approval when required. Keep extracted candidates distinct from confirmed facts. Use `business_material_decide` to apply a decision, `business_facts_resolve` for a factual disagreement, and `business_correct` for an explicit edit. Report the saved change, remaining candidates, and their provenance.
