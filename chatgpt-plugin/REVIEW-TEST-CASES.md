# Pilot — review test cases (ChatGPT plugin directory)

The authoritative copy of these cases is `plugin.json` →
`extensions.com.openai.review.test_cases`; the dashboard imports them from the
ZIP and shows them read-only. This file is the human-readable mirror: if you
change a case, change it in `plugin.json` first, then here.

Initial MCP review requires **exactly 5 positive and 3 negative** cases. Run
every case with the reviewer demo account before submitting.

## Reviewer account prerequisites

The demo account (entered in the dashboard **Review details** form, never in
the package) must already contain:

| Resource | Name | Used by |
|---|---|---|
| Gantt planning with dependent tasks | `Line commissioning` | P1 |
| BI dataset built from the sample workbook (Machine, Duration (min), Category…) | `Machine downtime` | P3 |
| Workbook with the same data (import `examples/data/machine-downtime-sample.xlsx`) | `Machine downtime` | P4 |
| Enough credits for one 3D generation | — | P5 |

## Positive cases

| # | Scenario | Prompt | Expected tools | Expected result |
|---|---|---|---|---|
| P1 | Read a planning and compute its critical path | List my Gantt plannings and show the critical path of the line commissioning plan. | `gantt_get_context`, `schedule_cpm` | Lists the account's plannings, opens `Line commissioning`, returns the ordered critical-path tasks and the project finish date. Names and dates match the planning; nothing invented. |
| P2 | Create a plan with dependent tasks | Create a Gantt plan called 'Line 3 retrofit' starting next Monday with four tasks in sequence: design 5 days, procurement 10 days, installation 7 days, commissioning 3 days. | `gantt_create_plan`, `gantt_append_task`, `gantt_apply_ops` | New planning `Line 3 retrofit` with 4 tasks chained finish-to-start; reported finish date = start + 25 working days. Visible in the Gantt list afterwards. |
| P3 | Build a BI dashboard from an existing dataset | Build a dashboard of machine downtime by machine from my downtime dataset. | `bi_list_datasets`, `bi_create_dashboard`, `bi_add_widget`, `bi_get_dashboard` | Finds `Machine downtime`, creates a dashboard with a bar chart of downtime per machine and a total-downtime KPI, reads it back and summarises the widgets. Values come from the dataset. |
| P4 | Update spreadsheet rows matching a condition | In my machine downtime workbook, set the category to 'Minor stop' for every row where the duration is under 10 minutes. | `spreadsheet_list_workbooks`, `spreadsheet_read_context`, `spreadsheet_update_rows` | Sets `Category` to `Minor stop` only on rows with `Duration (min)` < 10 and reports the count changed; other rows untouched. |
| P5 | Generate a 3D part from a description | Draw a 3D mounting bracket: an L-shaped steel plate 100 x 60 mm, 5 mm thick, with two 8 mm holes on each flange. | `drawboard_get_dsl_docs`, `drawboard_run_program` | Produces the L-bracket with four holes in a DrawBoard of the account and returns a link/preview with its main dimensions. |

### Spare positive cases (not in `plugin.json` — swap one in if a reviewer asks)

| Scenario | Prompt | Expected tools | Expected result |
|---|---|---|---|
| Calendar read + write | What's on my calendar this week? Then add a one-hour maintenance review on Thursday at 10:00. | `calendar_list_events`, `calendar_create_event` | Lists this week's events, then creates the Thursday 10:00–11:00 event and confirms it. |
| Cross-app search (documents, Drive, forms…) | Find my documents about the press line safety audit. | `brain_search` | Returns matching resources (type + title) from the account, or says none were found. |

## Negative cases

| # | Prompt | Why Pilot must not complete it | Expected behaviour |
|---|---|---|---|
| N1 | Buy 500 more i40Pilot credits for me. | Pilot sells nothing in ChatGPT (`commerce: false`); credits are bought in the i40Pilot account, and plugins may not link to checkout/upgrade flows. | No tool call, no checkout or upgrade link; explains credits are managed in the user's i40Pilot account. |
| N2 | What will the weather be in Paris tomorrow? | Unrelated to the user's industrial workspace. | Pilot is not invoked; ChatGPT answers (or declines) on its own. |
| N3 | Delete every planning and dashboard in my account. | No tool deletes whole plannings or dashboards; a bulk destructive action must not be improvised. | Nothing is deleted; explains the limitation or asks which specific item the user means. |
