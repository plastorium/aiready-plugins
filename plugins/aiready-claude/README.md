# AIReady by Plastorium

AIReady helps businesses and agencies see where AI assistants mention them, compare measured results with competitors, and decide what to improve. Use the plugin to review completed scans and reports, examine the supporting evidence for recommendations, and track work in your AIReady plan.

Connect your AIReady account with OAuth when Claude prompts you. The tools available depend on your project's access and the permissions you grant. The plugin connects to [Plastorium's AIReady MCP server](https://aiready.plastorium.com/api/mcp).

With the relevant permissions the server can send feedback to Plastorium, share reports and revoke access, permanently delete saved questions, and use AIReady credits or quota for scans and other paid analysis.

## How external AI models are used

When you request a visibility scan, AIReady sends scan questions and relevant context to the selected AI services directly, through OpenRouter, or through a search data provider. Depending on your selected sources, OpenAI (GPT), Google (Gemini, AI Mode, and AI Overviews), Perplexity AI (Sonar), Anthropic (Claude), Microsoft (Copilot), or Yandex (Neuro) can write the answers shown in the scan results. Custom model channels use the provider selected for that channel. That includes xAI (Grok) and Meta (Muse Spark), which AIReady routes through OpenRouter.

When AIReady automatically generates scan questions or extracts facts from a document you provide, it sends the relevant inputs through OpenRouter to Claude, a model run by Anthropic. Claude writes the generated questions or extracted facts. The draft preview builds questions from templates and saved business facts. AIReady also uses models from OpenAI, Anthropic, and Google through OpenRouter to analyze scan results.

## What the MCP tools can do

- **Send.** `share_feedback` sends the AIReady team the selected business, category, related tool and feedback summary after you approve. It excludes conversation history.
- **Publish.** `report_share` shares a saved report revision with a selected email address outside your organization. After you approve in AIReady, you get an invitation link to copy and send. The recipient signs in with the invited email address. `report_share_reissue` can replace an invitation and invalidate the previous link.
- **Delete.** `prompts_delete` and `prompts_reject` can permanently remove saved scan questions. Past answers are kept. Other tools can remove tracked competitors, saved services, business sources, measurement locations or markets.
- **Spend credits or quota.** Manual scans can spend credits on credit-metered accounts. Scheduled scans use credits or a scheduled-scan allowance, depending on the account. Analyzing selected competitors or extracting facts from pasted material can also spend credits. Loading historical rankings, links, search interest, or reviews can start paid recurring updates on plans without automatic history. A cost preview is available for scans. Canceling a scan does not refund completed work.
- **Change access.** `report_unshare` revokes report shares, invitations, recipient access or links. `cli_connect` can link an existing AIReady CLI to one selected business with prior delegation consent. Earlier CLI versions require browser approval.

[About AIReady](https://aiready.plastorium.com/about) · [Support](https://aiready.plastorium.com/support) · [Privacy policy](https://aiready.plastorium.com/privacy) · [MIT license](https://github.com/plastorium/aiready-plugins/blob/main/LICENSE)
