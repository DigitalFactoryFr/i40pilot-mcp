# Pilot — ChatGPT plugin directory submission notes

Package format: **Agent Plugins** (root `plugin.json` + `mcp.json`, OpenAI
settings under `extensions.com.openai`). Schema sources, read 2026-11-05:

- https://developers.openai.com/plugins/deploy/submission (also served at
  https://developers.openai.com/apps-sdk/deploy/submission) — dashboard flow,
  manifest field reference, limits, review/publication fields.
- https://developers.openai.com/plugins/build/plugins — layout, path rules,
  `mcp.json` OAuth reference (`extensions["com.openai"].auth`).
- https://developers.openai.com/plugins/plugin-guidelines — commerce rules.
- https://agent-plugins.org/schemas/1.0.0/plugin.schema.json and
  https://agent-plugins.org/schemas/1.0.0/mcp.schema.json

## Package contents

```
chatgpt-plugin/
├── plugin.json          # identity + listing + review cases + release notes
├── mcp.json             # one remote server, streamable-http, OAuth via DCR
└── assets/icon.png      # 512×512 PNG from https://i40pilot.app/icons/icon-512.png
```

`REVIEW-TEST-CASES.md` and this file are NOT shipped in the ZIP.

## Build the ZIP

```bash
cd chatgpt-plugin && rm -f ../pilot-chatgpt-plugin.zip && zip -r ../pilot-chatgpt-plugin.zip plugin.json mcp.json assets/icon.png
```

(The icon lives under `assets/` because the docs ask for `./`-prefixed paths and
recommend `./assets/`; the manifest points `logo` and `composerIcon` at
`./assets/icon.png`.)

## Dashboard steps, in order (https://platform.openai.com/plugins)

1. **Prerequisites** — organization owner, or member with *Apps Management
   Write*. Complete individual/business verification in organization settings
   (the directory shows the verified identity's name).
2. **Upload ZIP** — *Upload new or existing plugin* → choose the verified
   **Developer identity** (i40Pilot) → *Upload plugin* → pick
   `pilot-chatgpt-plugin.zip`. Fix any validation errors and re-upload.
3. **Metadata & Skills** — wait for checks, read *Issues*, *Copy issues*, fix the
   package, *Upload plugin to fix issues*. Public URLs must be reachable and
   identify the same publisher.
4. **MCPs → Connect** — check *MCP Server URL* (`https://api.i40pilot.app/mcp`)
   and *Authentication* (read from `mcp.json`: OAuth, DCR — no client secret to
   enter).
5. **Domain verification** — the portal shows a token. Serve it as **plain text,
   exactly the token, no JSON**, at
   `https://api.i40pilot.app/.well-known/openai-apps-challenge`
   (or an eligible parent origin such as `https://i40pilot.app/...`). Must be
   HTTPS; paths are ignored. This needs a backend change/deploy on our side.
6. **Connect & authorize** — sign in with the account used for the scan, wait
   for the **tool scan**, read *Issues*, fix server-side, then *Reconnect* /
   *Rescan*. Only one MCP server can be connected per plugin.
7. **Review information → Review details** — test cases, release notes and
   commerce flag are imported from `plugin.json` (read-only). Enter here:
   - **reviewer demo account**: dedicated test account, login URL, workspace
     details, sign-in instructions; sample data only; **no MFA / email or SMS
     codes / magic links / private network**. It must hold the resources listed
     in `REVIEW-TEST-CASES.md` and enough credits for case P5.
   - **video walkthrough URL** (see below) if not in the package.
   - *Save details*.
8. **Submit for review** — select the draft, *Submit for review*, complete the
   **policy attestations**. Track under *Review status*; rejections arrive by
   email (appeal by replying).
9. **Publish** — open the approved package version → *Publish plugin*.

Later: metadata/skills changes = new ZIP with a bumped `version`; tool changes
are picked up by the daily scan or *Rescan*. Changing the MCP URL needs support.

## Fields not filled in the package (to fill in the dashboard / decide)

| Field | Why it is absent | Action |
|---|---|---|
| `review.demo_recording_url` | No video exists yet; required for MCP review. | Record the 5 positive cases, host at an accessible URL, either add the key to `plugin.json` (`extensions.com.openai.review.demo_recording_url`) or enter it in Review details. |
| Reviewer credentials | The ZIP rejects `test_credentials` / `reviewer_instructions` by design. | Dashboard → Review details. |
| Domain-verification token | Issued by the portal at connect time. | Serve at `/.well-known/openai-apps-challenge`. |
| `publication.countries` | Omitted on purpose: omission = no targeting change; `[]` would remove restrictions. | Decide availability; set in package or dashboard. |
| `publication.translations` (e.g. `fr-FR`) | Optional; import doesn't yet change the displayed listing. | Optional. |
| `brandColor` / `brandColorDark` | Brand hex not given. | Optional; `#RRGGBB`, ≥2:1 contrast vs white / `#212121`. |
| `composerIconDark`, `logoDark`, `screenshots` | No assets provided. | Optional. |
| `onboardingSkill` / `skills/` | No skill written; not required. | Optional. |
| `license` | Repo is public with a LICENSE file, but the package licence wasn't specified. | Add e.g. `"license": "MIT"` if appropriate. |
| Dedicated support page | `supportURL` must be HTTPS, so `mailto:` is not allowed; set to `https://i40pilot.app`. | A real support/contact page would be better — reviewers check that public URLs identify the publisher. |

## Points I was unsure about

1. **`mcp.json` `extensions` vs the published schema.** The OpenAI docs put
   OAuth under `mcpServers.<name>.extensions["com.openai"].auth`, but the
   agent-plugins.org 1.0.0 `streamableHttpServer` definition has
   `additionalProperties: false` with only `type`, `url`, `headers`. A strict
   validator against that schema would reject the `extensions` key. I followed
   the OpenAI docs (the portal reads auth from there). If the upload rejects it,
   remove the `extensions` block: the docs say omitted values "remain available
   for discovery", and our discovery documents advertise everything (registration
   endpoint, S256, `token_endpoint_auth_methods_supported: ["none"]`, scope `mcp`).
2. **No `registrationUrl` / scopes override.** Discovery at
   `/.well-known/oauth-authorization-server` already returns
   `registration_endpoint: https://api.i40pilot.app/oauth/register` and
   `scopes_supported: ["mcp"]` (checked live 2026-11-05), so per the docs they
   are omitted.
3. **`category: "Productivity"`.** The docs only say "category title from the
   dashboard, such as Productivity or Developer Tools"; the full list is not
   published. Check the dashboard for a closer one (e.g. Business).
4. **`drive_search` does not exist.** The live tool list has no `drive_search`
   (only `drive_create_upload_url`); Drive/document search goes through
   `brain_search`, which is what the spare case uses.
5. **`gantt_apply_ops` in P2.** It is on the live server but not in the public
   `docs/tools.md`; the model may finish P2 with `gantt_append_task` alone.
   `tools_triggered` is a free string, so listing both is acceptable — verify
   with the demo account and trim if it never fires.
6. **MCP Apps UI (`i40pilot_show`).** Packages with `apps` / `.app.json` are
   blocked; that is a package-level declaration we do not use. Server-provided UI
   resources are covered by the guidelines' UI rules — watch the tool scan.
7. **Credits wording.** Plugins may let users use what their existing plan
   already includes, but must not show plans, start subscriptions or promote
   upgrades. Make sure no tool result returns an upgrade/checkout link (e.g. on
   "insufficient credits") — the automated scan or N1 could flag it.
