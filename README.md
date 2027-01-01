# i40Pilot MCP · from a question to a working file

[![MCP Registry](https://img.shields.io/badge/MCP_Registry-i40Pilot-0b7285)](https://registry.modelcontextprotocol.io/v0.1/servers?search=i40pilot)
[![Transport](https://img.shields.io/badge/Streamable_HTTP-OAuth_2.1-315a88)](#connect-your-assistant)
[![License](https://img.shields.io/badge/docs-MIT-green)](LICENSE)

**How late will the line restart? Which machine cost us the most time? Can the supplier open this part as a STEP file?**

Use [i40Pilot](https://i40pilot.app?utm_source=github&utm_medium=mcp_readme) from ChatGPT, Claude or another [MCP](https://modelcontextprotocol.io) client. Start with a read-only calculation. With write access you can turn the result into a schedule, a dashboard or a file in your project.

[Try the example](#the-30-minute-delay-that-costs-10-minutes) · [Connect](#connect-your-assistant) · [Request a file by email](#ask-by-email) · [Guide en français](docs/fr.md)

![An i40Pilot downtime dashboard, a critical path and a 3D assembly shown in an AI client](assets/demo.gif)

## The 30-minute delay that costs 10 minutes

Your shift is about to start. Two teams work in parallel, and the line can only restart when both finish. [Connect in read-only mode](#connect-your-assistant) and paste this into your assistant.

> Use i40Pilot to calculate a restart schedule without saving anything. Preparation A takes 20 minutes. Then repair B takes 50 minutes and inspection C takes 30 minutes, in parallel. Restart D takes 15 minutes after both finish. Which task has slack? If inspection takes 30 minutes longer, how late will we finish? Give me both critical paths.

| Run | Critical path | Time to finish | Slack |
|---|---|---:|---|
| Original | A → B → D | 85 min | C can slip 20 min |
| Longer inspection | A → C → D | 95 min | B can slip 10 min |

**The restart slips by 10 minutes.** The first 20 minutes of the delay use the inspection’s slack. Check it by hand with `20 + max(50, 30) + 15`, then replace 30 with 60.

[Open the exact MCP request](examples/restart.json). Change C’s `durationMin` to 60 for the second run. The calculation uses `schedule_cpm`, costs **0 i40Pilot AI credits** and needs no project data. Each run counts toward your call allowance. Your AI client may have separate charges.

## Pick a deliverable

| Start with | What to ask for | How to check it |
|---|---|---|
| [Sample Excel file](examples/data/machine-downtime-sample.xlsx) | A downtime dashboard with a Pareto chart | [Reconcile all 199 stops](examples/downtime.md) |
| A sketch with dimensions or a saved 3D assembly | A STEP file, a parts list and a dimensioned drawing | [Check exact geometry, meshes and missing dimensions](examples/handoff.md#engineering) |
| An existing project schedule | A what-if study before moving any dates | [Compare the two finish dates](examples/handoff.md#planning) |
| A project document | A PDF handover for the next shift | [Check page coverage and delivery status](examples/handoff.md#documents) |

## Ask by email

No MCP client handy? Write to **[ai@i40pilot.app](mailto:ai@i40pilot.app)** with the result you need, the source information you can share and how you will check the file. [Copy a sample request](examples/handoff.md). Use a non-confidential example first. Ask for feasibility, timing and any cost before work starts. A request may need clarification or human review.

## Connect your assistant

Use this hosted **Streamable HTTP** endpoint. There is no local server to install.

```text
https://api.i40pilot.app/mcp
```

| Client | Setup |
|---|---|
| [ChatGPT](https://developers.openai.com/plugins/deploy/connect-chatgpt) | If your workspace allows it, open **Plugins → + → Add custom MCP server**. Enter the URL, choose OAuth and review the tools. |
| [Claude](https://claude.ai/) | Open **Settings → Connectors → Add custom connector**, paste the URL and connect. |
| [Claude Code](https://code.claude.com/docs/en/mcp) | Run `claude mcp add --transport http i40pilot https://api.i40pilot.app/mcp`, then sign in through `/mcp`. |
| Cursor or VS Code | Merge the [Cursor config](examples/cursor-mcp.json) into `.cursor/mcp.json` or the [VS Code config](examples/vscode-mcp.json) into `.vscode/mcp.json`. |
| Other agents | Use a client supporting remote MCP over Streamable HTTP and OAuth with dynamic client registration and PKCE. For unattended integrations, see [project tokens](docs/static-token.md). |

Sign in to [i40Pilot](https://i40pilot.app?utm_source=github&utm_medium=mcp_readme), select one project and keep **read-only** for the first example. A project administrator can grant write access. Each client manages its own approvals. [What can be remembered?](docs/tools.md#permissions-and-updates)

## Explore and contribute

[Browse examples by tool](docs/tools.md) or ask your client to show its connected tools. The list depends on your project and permissions. Exports, writes and AI operations may use credits. Check your account limits before starting a job.

**Try changing one input.** What happens if inspection takes 75 minutes? Share a [reproducible example or unexpected result](https://github.com/DigitalFactoryFr/i40pilot-mcp/issues/new?template=tool.yml) with the prompt, your client and an independent check. Use synthetic data. Keep tokens, temporary links, private documents and customer details out of GitHub.

[Connection help](https://github.com/DigitalFactoryFr/i40pilot-mcp/issues/new?template=connection.yml) · [Report a security issue privately](https://github.com/DigitalFactoryFr/i40pilot-mcp/security/advisories/new)

The [MIT license](LICENSE) covers this repository’s documentation and examples. The hosted i40Pilot service is proprietary.
