# Learnings

Corrections and observations collected during configuration sessions.
Entries are tagged by skill and dated.

---

[cc-config:cc-config-optimize] This is a Chrome extension with no .env files; the broad Read(./.env.\*) deny rule was replaced with an enumerated list to avoid accidentally blocking .env.example files in future — 2026-06-29

[ci:claude-review] A claude-review failure with is_error:true, 0 cost and empty modelUsage after ~2 s is not proof of a bad token (user confirmed the token was valid); the action hides the real error, so reproduce with the CLI locally before blaming the secret — 2026-12-19
