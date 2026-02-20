# NetBox CLI - AI Agent Guide

## Purpose
This CLI provides access to NetBox, an open-source web application for network infrastructure management and IP address management (IPAM).

## Installation
```bash
npm install -g @ktmcp-cli/netbox
```

## Configuration
```bash
netbox configure --api-key YOUR_API_KEY --base-url https://netbox.example.com/api
```

## Common Commands

### Device Management
```bash
netbox devices:list
netbox devices:list --limit 20 --offset 0
netbox devices:get DEVICE_ID
netbox devices:list --json
```

### Site Management
```bash
netbox sites:list
netbox sites:list --limit 20 --offset 0
netbox sites:get SITE_ID
netbox sites:list --json
```

### View Configuration
```bash
netbox config:show
```

## Output Formats
- Default: Human-readable formatted list
- `--json`: Raw JSON response from API

## Exit Codes
- 0: Success
- 1: Error (missing config, API error, network error)

## Common Use Cases
1. **Network Inventory** - Track all network devices and equipment
2. **Site Management** - Organize and manage datacenter locations
3. **IPAM** - IP address allocation and management
4. **Documentation** - Maintain infrastructure documentation
5. **Automation** - Integrate with network automation tools
6. **Capacity Planning** - Track rack space and power usage

## Error Handling
The CLI provides clear error messages for:
- Missing API credentials
- Invalid base URL
- Network errors
- API rate limits
- Resource not found

## Best Practices
- Use `--json` for programmatic access
- Implement pagination for large datasets
- Cache responses when appropriate
- Use filters to narrow down results
- Keep base URL consistent across queries
