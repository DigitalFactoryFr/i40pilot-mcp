# Project tokens for unattended clients

For interactive use, [connect with OAuth](../README.md#connect-your-assistant). A static bearer token identifies a project and can expose a different tool list. It does not carry a person’s OAuth grant.

1. As a project administrator, open **Connections → MCP tokens**. Create a separate token for the integration, give it a recognisable name and set an expiry. The panel creates read-only tokens by default.
2. Copy the token once into your secret manager. Inject it as `I40PILOT_MCP_TOKEN` in the process environment. Never put it in a repository, prompt, screenshot or issue.
3. For a discovery check, run the following in a private shell. Avoid verbose HTTP logging.

```bash
curl --silent --show-error --fail-with-body https://api.i40pilot.app/mcp \
  -H "Authorization: Bearer ${I40PILOT_MCP_TOKEN:?Set the project token first}" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  --data '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Use a standard MCP client for normal operation. Check that the tool you need appears in the response. A missing write tool is expected on a read-only token. Revoke the integration’s token when it is no longer needed or if it is exposed.
