# Security

Tapnote is a development tool. It exposes your local dev server to one paired phone on your Wi-Fi and hands text from that phone to an AI agent that can edit your code. This page says what it protects against and what it does not.

## Reporting a vulnerability

Please report privately through GitHub: **Security → Report a vulnerability** on `github.com/johnydec/tapnote`. Do not open a public issue for something exploitable.

## What Tapnote protects against

| Threat | Protection |
| --- | --- |
| Someone else on the Wi-Fi opens your dev server | Every request needs a session cookie. Without it the proxy answers 403, for pages, the overlay, feedback and WebSockets alike. |
| Someone sees the QR code (screen share, photo) | A code pairs exactly one device and expires after 10 minutes. The terminal prints a line every time a device pairs. |
| Someone captures the session cookie on the network | A session only works from the IP address that paired. |
| A website you visit tries to reach the proxy (CSRF, DNS rebinding, cross-site WebSocket) | The proxy only answers to its own `ip:port` Host, the cookie is `SameSite=Lax` and `HttpOnly`, and feedback and WebSocket handshakes from another origin are refused. |
| The proxy is reachable from other networks | It listens only on the LAN address shown in the terminal, not on all interfaces. |
| A crafted link redirects a paired phone to another site | The pairing redirect always stays on the proxy's origin. |
| Feedback text attacks your terminal | Control characters, escape sequences and bidirectional overrides are stripped before anything is stored or printed. |
| Feedback fills your disk | 256 KB per item, 20 items per minute, 100 pending items. |
| A cloned repository ships its own `.tapnote/` folder | Stored items are re-validated when read. Symlinks, oversized files and ids that do not match their file name are ignored, and nothing is ever written through a symlink. |
| Feedback text tries to instruct your agent (prompt injection) | The MCP server labels every item as untrusted data and tells the agent to act only on UI changes in the project. See the limits below. |

## What it does not protect against

- **Plain HTTP.** Traffic between phone and computer is not encrypted. Anyone who can watch the network can read your pages. Use Tapnote on a network you trust, not on public Wi-Fi.
- **Code running on your own page.** Scripts on the page you preview (your app, its dependencies, third-party tags) run in the same origin as the overlay. They can send feedback as if you had tapped it. Tapnote cannot tell them apart: over plain HTTP the browser gives a server no way to do so. The terminal shows every item as it arrives, so read the feedback list before you tell an agent to act on it.
- **Prompt injection is reduced, not solved.** The warning to the agent is a mitigation. Keep your agent's normal permission prompts on while it works through feedback, and do not let it run with unrestricted shell access.
- **The paired phone is trusted.** It reaches your dev server as if it were your own browser, including dev-only endpoints your framework exposes to localhost.
- **Your dev server's policies are relaxed in the preview.** To make the overlay work, the proxy adds `'self'` to `script-src` and `connect-src` of a Content-Security-Policy, and drops `Secure` and `Domain` from cookies. This affects only what the phone sees through Tapnote.

## Supply chain

- The published package has no dependencies and no install scripts. Everything is one bundled file.
- `npx github:johnydec/tapnote` runs the latest commit. Pin a release (`#v0.1.0`) if you want a fixed version.
