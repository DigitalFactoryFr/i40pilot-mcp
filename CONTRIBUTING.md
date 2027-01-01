# Checking the guide

With Node.js 22 or later, run `npm ci --ignore-scripts` and `npm run gate`. These checks run locally without a project, API credentials or AI credits. They check the example configurations against `server.json`, validate JSON-RPC requests, resolve local links, check JavaScript types and verify that the tests detect broken contracts.

For a new example, include a prompt, synthetic inputs, a way to check the answer independently and one input the reader can change. Identify actions that write data or spend credits. Keep project files and credentials private.

## Maintainers

The merge policy is maintained separately. Configure the absolute path of the trusted policy checkout with `git config --local i40pilot.policyRepo /absolute/path/to/checkout`. Review the changes to the guard and entry points before running them. Use a clean checkout of the proposed branch and an authenticated GitHub CLI.

Run `npm run pr:merge -- <number> --dry-run` to check eligibility, then `npm run pr:merge -- <number>`. The launcher loads the shared policy from its remote main branch and keeps this repository as the target. Without the policy checkout the command fails closed. Check the resulting commit and the post-merge log in the Git directory.
