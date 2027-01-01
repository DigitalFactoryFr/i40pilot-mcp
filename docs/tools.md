# Find a tool for your project

An authenticated MCP client gets the names, input schemas and annotations for its own connection from [`tools/list`](https://modelcontextprotocol.io/specification/latest/server/tools). Use those names as returned. A client may add a prefix in its own interface. A static project token can expose a smaller set than OAuth.

The [developer catalogue](https://i40pilot.app/developers) documents the public REST API. Some OAuth tools only appear in the connected client. The examples below are starting points, not a permission list.

| Goal | Tools to look for | Check the result |
|---|---|---|
| Find and preview a resource | `brain_search`, `i40pilot_show` | Match the resource type and ID. Open the link if the client cannot display the preview. |
| Calculate a schedule from scratch | `schedule_cpm`, `schedule_dates` | [Run a four-task example](../examples/restart.json). Use minutes for CPM. Supply a start, time zone and calendar for dates. |
| Review an existing Gantt | `gantt_get_context`, `gantt_analyze_schedule_health`, `gantt_simulate_scenario` | Check dependencies, slack, resource conflicts and the simulated finish before applying a change. |
| Save or export a plan | `gantt_create_plan`, `gantt_apply_ops`, `gantt_export` | Read back the saved tasks. Check for rejected operations. Ask for Excel or MS Project XML. |
| Read a workbook | `spreadsheet_list_workbooks`, `spreadsheet_discover_sheets`, `spreadsheet_read_context` | Follow the next page until all requested rows are accounted for. |
| Turn data into a dashboard | `bi_create_dataset_from_workbook`, `bi_create_dashboard`, `bi_add_widget`, `bi_get_dashboard` | Check the source sheet, aggregation and [control totals](../examples/downtime.md). |
| Analyse production | `oee_export_report`, `bi_describe_dataset`, `bi_export_powerbi` | Check the period, machine and missing measures. A missing value is not zero. |
| Design or inspect a part | `drawboard_get_dsl_docs`, `drawboard_run_program`, `drawboard_inspect_part`, `drawboard_view_render` | Compare measured dimensions with the supplied drawing. A render alone cannot verify a fit. |
| Prepare a supplier package | `drawboard_bom`, `drawboard_export_step`, `drawboard_export_drawing`, `drawboard_export_dxf` | [Review each article](../examples/handoff.md#engineering) and flag any missing or meshed geometry. |
| Prepare a document | `document_discover_docs`, `docs_read`, `docs_write_blocks`, `docs_export_pdf` | Verify page count, fidelity and omitted blocks. |
| Work with files | `drive_search`, `drive_create_upload_url`, `spreadsheet_create_workbook_from_file` | Check the project and file ID. Treat signed URLs as private. |
| Review a customer handover | `crm_describe`, `crm_search`, `crm_timeline` | Confirm the company and date range before sharing anything. |
| Plan a meeting or update a form | `calendar_list_events`, `calendar_create_events`, `forms_update_fields` | Check time zone, skipped events and fields. Request invitations separately. |
| Test a custom app | `custom_apps_check`, `custom_apps_try`, `custom_apps_render` | Distinguish code checks, simulated operations and what the page actually shows. |
| Follow long-running work | `i40pilot_job_status` | Keep the returned job ID. Wait for a final status and inspect the result before reporting success. |

## Permissions and updates

**Connecting** — OAuth ties a client to the consenting person and selected project. Start read-only. Write actions require a write-enabled connection. A client that securely stores and rotates refresh tokens can renew access without asking you to sign in on every call. Revocation or a change of access may require reconnecting.

**Approving actions** — clients decide when to ask. Where your client supports saved rules, limit them to named low-risk reads for a trusted project. Keep review for sensitive data, sending, publishing, deleting and spending. MCP annotations describe expected effects. They do not override the client’s policy. A choice in one assistant does not transfer to another.

**Finding new tools** — refresh discovery on an existing connection first. In a [custom ChatGPT connection](https://developers.openai.com/plugins/deploy/connect-chatgpt), refresh the server metadata. For [published plugins](https://developers.openai.com/plugins/deploy/submission), OpenAI checks hosted tool changes separately. A new tool can remain unavailable pending review. Your administrator may also restrict tools.

**Troubleshooting** — if a tool is missing, check project, read/write access, client policies and the refreshed list. If the server is temporarily unavailable, retry a read later. Before retrying a write, check the project or job status to avoid duplicates. For scripts, [use a dedicated project token](static-token.md). Never copy an OAuth token from another client.
