![Banner](https://raw.githubusercontent.com/ktmcp-cli/netbox/main/banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw  
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# NetBox API

> **⚠️ Unofficial CLI** - Not officially sponsored or affiliated with NetBox.

Infrastructure resource modeling

## Installation
```bash
npm install -g @ktmcp-cli/netbox
```

## Quick Start
```bash
netbox config set --api-key YOUR_API_KEY
netbox --help
```

## Commands

### Configuration
```bash
netbox config set --api-key YOUR_KEY
netbox config get
```

### List Resources
```bash
netbox list
```

## Why CLI > MCP?
No server to run. No protocol overhead. Just install and go.

## License
MIT — Part of the [Kill The MCP](https://killthemcp.com) project.
