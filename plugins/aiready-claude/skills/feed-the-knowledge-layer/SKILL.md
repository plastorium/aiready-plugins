---
name: feed-the-knowledge-layer
description: Adds business sources or supplied material, reviews extracted facts, and resolves factual disagreements in AIReady.
---

# Feed the knowledge layer

Read the [shared guidance](../aiready/references/core-rules.md). Confirm the intended business and what material the person wants AIReady to use. Read existing facts with `business_facts` or existing sources with `business_sources` before proposing changes.

Use `business_material_add` for material the person provides, and `business_source_add` for a requested source URL. Before paid extraction, explain the returned cost and wait for approval when required. Keep extracted candidates distinct from confirmed facts. Use `business_material_decide` to apply a decision, `business_facts_resolve` for a factual disagreement, and `business_correct` for an explicit edit. Report the saved change, remaining candidates, and their provenance.
