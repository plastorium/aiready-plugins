# AIReady by Plastorium

AIReady helps businesses and agencies see where AI assistants mention them, compare measured results with competitors, and decide what to improve. Use the plugin to review completed scans and reports, examine the supporting evidence for recommendations, and track work in your AIReady plan.

Connect your AIReady account with OAuth when Claude prompts you. The tools available depend on your project's access and the permissions you grant.

## How external AI models are used

When you request a visibility scan, AIReady sends scan questions and relevant context to the selected AI services directly, through OpenRouter, or through a search data provider. Depending on your selected sources, OpenAI (GPT), Google (Gemini, AI Mode, and AI Overviews), Perplexity AI (Sonar), Anthropic (Claude), Microsoft (Copilot), or Yandex (Neuro) can write the answers shown in the scan results. Custom model channels use the provider selected for that channel. That includes xAI (Grok) and Meta (Muse Spark), which AIReady routes through OpenRouter.

When AIReady automatically generates scan questions or extracts facts from a document you provide, it sends the relevant inputs through OpenRouter to Claude, a model run by Anthropic. Claude writes the generated questions or extracted facts. The draft preview builds questions from templates and saved business facts. AIReady also uses models from OpenAI, Anthropic, and Google through OpenRouter to analyze scan results.

## What the MCP tools can do

- **Send.** The tools can send feedback and a summary you approve to the AIReady team.
- **Publish.** The tools can share a version of a saved report with a selected recipient outside your organization. After you approve it in AIReady, you get an invitation link to copy and send. The recipient signs in with the invited email address.
- **Delete.** The tools can permanently delete saved scan questions or suggestions and remove saved services, sources, business locations or markets. Deleting a question keeps its past answers.
- **Spend credits or quota.** Manual scans can spend credits on credit-metered accounts. Scheduled scans use credits or a scheduled-scan allowance, depending on the account. Analyzing selected competitors or extracting facts from pasted material can also spend credits. Loading historical rankings, links, search interest, or reviews can start paid recurring updates on plans without automatic history. A cost preview is available for scans. Canceling a scan does not refund completed work.
- **Change access.** The tools can revoke report shares, invitations, recipient access or links. They can also link the AIReady CLI to one selected business with prior delegation consent. Earlier CLI versions require browser approval.

[About AIReady](https://aiready.plastorium.com/about) · [Support](https://aiready.plastorium.com/support) · [Privacy policy](https://aiready.plastorium.com/privacy) · [MIT license](https://github.com/plastorium/aiready-plugins/blob/main/LICENSE)
