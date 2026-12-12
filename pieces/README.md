# pieces

Independent, live-loaded pieces for the TA.Shell app. **No rebuilds.** Public on purpose — no secrets here.

- [index.json](index.json) — the list (fetched at app start; small)
- `{id}/main.js` — one piece; fetched only when opened (AJAX-style), cached per version

**Contract:** `var commands = [ { name, hint, run: function (input) { return "text"; } } ];`
Host gives `host.now()`, `host.stardate()`. Sandboxed: no device access, 2-second limit.
**To update a piece:** edit its `main.js`, bump its `version` in `index.json`.

| Piece | What |
|---|---|
| [hello](hello/main.js) | echo + stardate |
| [weights](weights/main.js) | −20…+20 → meaning |
| [hdi-explain](hdi-explain/main.js) | GUID → blocks, dimension, v8 check |
