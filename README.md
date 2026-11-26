# Tapnote

Preview your local dev server on a real phone, tap the element that looks wrong, and send the note straight to your AI coding agent.

**[johnydec.github.io/tapnote](https://johnydec.github.io/tapnote/)**

One command, no app to install on the phone, no account, nothing hosted. Works with any framework because it sits in front of your dev server as a proxy.

```
$ npx github:johnydec/tapnote 3000

  Tapnote  http://192.168.1.20:4000
  Proxying localhost:3000

  [QR code]

  Scan with your phone camera.
  1 device connected (iPhone, Safari)
  New feedback #1  button.cta  "Button sits too low"  .tapnote/20261126-143502-1f30.md
```

## Quick start

1. Start your dev server as usual, for example on port 3000.
2. In a second terminal, in the same project folder, run `npx github:johnydec/tapnote 3000`.
3. Scan the QR code with your phone camera. Phone and computer must be on the same Wi-Fi.
4. On the phone, tap the **+** button, tap the element, write what is wrong, and press **Send**.
5. Tell your agent "fix the feedback from my phone". It reads the note through MCP, edits the code, and hot reload updates the page on your phone.

## Connect your agent

Tapnote ships an MCP server with two tools: `list_feedback` (pending items with full content) and `resolve_feedback` (id, optional note).

**Claude Code.** Install the plugin. It adds the MCP server and a skill that teaches Claude how to work through the feedback:

```
/plugin marketplace add johnydec/tapnote
/plugin install tapnote@tapnote
```

**Cursor and other clients.** Add the MCP server to the client's config:

```json
{
  "mcpServers": {
    "tapnote": { "command": "npx", "args": ["-y", "github:johnydec/tapnote", "mcp"] }
  }
}
```

The MCP server reads `.tapnote/` in the project the agent is working in, so run `tapnote <port>` from that same folder.

No MCP? Every item is also a plain file. Point the agent at `.tapnote/*.md`.

## What the agent gets

Each feedback item is saved as `.tapnote/<id>.json` and `.tapnote/<id>.md` and contains:

- your note
- page path, local URL and title
- a unique CSS selector, tag name, visible text and the element's opening HTML tag
- bounding box and computed styles (color, background, font, padding, margin)
- viewport size, device pixel ratio, scroll position and user agent
- the last 20 console errors and uncaught exceptions

`.tapnote/` gets its own `.gitignore`, so the inbox never ends up in your commits.

## How it works

- **Proxy.** Tapnote listens on your LAN address and forwards HTTP and WebSocket traffic to `localhost:<port>`, so hot reload keeps working. It rewrites `Host`, `Origin` and `Referer` so the dev server sees a local browser, and rewrites redirects and cookies on the way back.
- **Overlay.** HTML responses get one script tag before `</body>`. The overlay is plain TypeScript in a Shadow DOM, so it does not depend on your framework or collide with your styles. A Content-Security-Policy is adjusted (or its nonce reused) so the script loads. Nothing in your project is changed.
- **Pairing.** The QR code carries a one-time token that expires after 10 minutes. The first device to open it gets a session cookie; everyone else on the network gets a 403. Press `n` in the terminal for a new code to pair another device.

## Security

Tapnote is for a network you trust. In short:

- Only the paired device gets in. A code works once, expires after 10 minutes, and the session is tied to the phone's IP address.
- The proxy listens only on your LAN address and refuses requests for any other host or from any other origin.
- Feedback is stripped of control characters and size-limited, and the agent is told to treat it as untrusted data, not instructions.
- Traffic is plain HTTP, and scripts on the page you preview can send feedback too. Read the feedback before you let an agent act on it.

The full threat model and how to report a problem are in [SECURITY.md](SECURITY.md).

## Options

```
tapnote <port>       Preview localhost:<port> on your phone and collect feedback
tapnote mcp          Start the MCP server that hands feedback to your AI agent

--port <n>           Port Tapnote listens on (default 4000)
--ip <address>       LAN address to put in the QR code (auto-detected)
--dir <path>         Feedback inbox directory (default .tapnote)
```

## Limits

- Same Wi-Fi only. Networks that isolate devices (offices, cafes) block the phone; use your phone's hotspot instead.
- HTTP only, so APIs that need a secure context (camera, geolocation, service workers) do not work in the preview.
- No screenshots. The agent works from the selector, styles and your note.
- Absolute `http://localhost:<port>` URLs inside your HTML or JavaScript are not rewritten. Use relative URLs.
- A CSP set through a `<meta>` tag is not adjusted, only CSP headers.
- Restarting Tapnote ends all sessions, so scan the new QR code.
- Developed and tested on macOS. Windows and Linux should work but are untested.

## Stay up to date

- **CLI.** `npx` keeps a copy of the version it first downloaded. To get the newest one, run `npx -y github:johnydec/tapnote#main 3000` once, or pin a release with `#v0.1.0`.
- **Claude Code plugin.** Third-party marketplaces do not update on their own. Run `/plugin marketplace update tapnote`, or turn on auto-update under `/plugin` → Marketplaces → tapnote.

Requires Node.js 20 or newer. MIT licensed.
