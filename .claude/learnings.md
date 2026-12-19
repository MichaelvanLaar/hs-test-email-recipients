# Learnings

Corrections and observations collected during configuration sessions.
Entries are tagged by skill and dated.

---

[cc-config:cc-config-optimize] This is a Chrome extension with no .env files; the broad Read(./.env.\*) deny rule was replaced with an enumerated list to avoid accidentally blocking .env.example files in future — 2026-06-29

[ci:claude-review] A claude-review failure with is_error:true, 0 cost and empty modelUsage after ~2 s means the CLI rejected its credentials; here the CLAUDE_CODE_OAUTH_TOKEN secret contained whitespace (wrapped `claude setup-token` output copied with a line break). The action hides the real error, so reproduce locally with the token in the env var (`claude -p "say hi"` → "Not logged in") and check it for whitespace — 2026-12-19
