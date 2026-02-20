![Banner](banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# NetBox CLI

Command-line interface for NetBox network infrastructure management. Manage devices, sites, IP addresses, and datacenter infrastructure directly from your terminal.

> **⚠️ Unofficial CLI** - This tool is not officially sponsored, endorsed, or maintained by NetBox. It is an independent project built on the public NetBox API. Official site: https://netbox.dev | API docs: https://demo.netbox.dev/api/docs/

## Features

- 🖥️ **Device Management** - List and manage network devices
- 🏢 **Site Management** - View and organize datacenter sites
- 🌐 **IPAM** - IP address management and allocation
- 📊 **JSON Output** - Machine-readable output for scripting and automation
- ⚙️ **Easy Configuration** - Simple credential management

## Installation

```bash
npm install -g @ktmcp-cli/netbox
```

## Configuration

```bash
# Set your API credentials
netbox configure --api-key YOUR_API_KEY --base-url https://netbox.example.com/api

# View current config
netbox config:show
```

Configuration is stored in `~/.ktmcp/netbox.json`

## Usage

### Devices

```bash
# List devices
netbox devices:list

# List with pagination
netbox devices:list --limit 20 --offset 0

# Get specific device
netbox devices:get DEVICE_ID

# JSON output
netbox devices:list --json
```

### Sites

```bash
# List sites
netbox sites:list

# List with pagination
netbox sites:list --limit 20 --offset 0

# Get specific site
netbox sites:get SITE_ID

# JSON output
netbox sites:list --json
```

## Examples

### View Network Devices
```bash
$ netbox devices:list

Devices:
  • router-01 (ID: 1) - Cisco ASR 9000
  • switch-core-01 (ID: 2) - Arista 7050
  • firewall-01 (ID: 3) - Palo Alto PA-5220
```

### Check Site Details
```bash
$ netbox sites:get 5

Site Details:
  Name: NYC Datacenter
  ID: 5
  Status: Active
  Facility: DC-NYC-01
  Region: Northeast
  Description: Primary datacenter in New York
```

### Export Inventory
```bash
# Export all devices to JSON
netbox devices:list --limit 100 --json > inventory.json
```

## API Documentation

- [NetBox Documentation](https://netbox.readthedocs.io/)
- [REST API](https://demo.netbox.dev/api/docs/)
- [API Guide](https://netbox.readthedocs.io/en/stable/integrations/rest-api/)

## Authentication

Generate an API token from your NetBox instance at Settings → API Tokens.

## License

MIT

---

Built with Commander.js • Powered by NetBox
