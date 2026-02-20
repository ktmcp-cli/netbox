import { Command } from 'commander';
import chalk from 'chalk';
import { loadConfig, setConfig, saveConfig } from './config.js';
import { listDevices, getDevice, listSites, getSite } from './api.js';

const program = new Command();

program
  .name('netbox')
  .description('CLI for NetBox network infrastructure management')
  .version('1.0.0');

// Configure command
program
  .command('configure')
  .description('Configure API credentials and settings')
  .option('--api-key <key>', 'NetBox API key')
  .option('--base-url <url>', 'NetBox API base URL')
  .action((options) => {
    if (options.apiKey) setConfig('apiKey', options.apiKey);
    if (options.baseUrl) setConfig('baseUrl', options.baseUrl);

    console.log(chalk.green('✓ Configuration saved'));
    console.log('\nCurrent configuration:');
    const config = loadConfig();
    console.log(JSON.stringify({
      baseUrl: config.baseUrl,
      apiKey: config.apiKey ? '***' + config.apiKey.slice(-4) : 'Not set'
    }, null, 2));
  });

// Devices commands
program
  .command('devices:list')
  .description('List devices')
  .option('--limit <number>', 'Number of items', '10')
  .option('--offset <number>', 'Offset position', '0')
  .option('--json', 'Output raw JSON response')
  .action(async (options) => {
    try {
      const result = await listDevices({
        limit: parseInt(options.limit),
        offset: parseInt(options.offset)
      });

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(chalk.blue('Devices:'));
        result.results?.forEach(device => {
          console.log(`  • ${device.name} (ID: ${device.id}) - ${device.device_type?.display || 'N/A'}`);
        });
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('devices:get <id>')
  .description('Get device details')
  .option('--json', 'Output raw JSON response')
  .action(async (id, options) => {
    try {
      const result = await getDevice(id);

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(chalk.blue('Device Details:'));
        console.log(`  Name: ${result.name}`);
        console.log(`  ID: ${result.id}`);
        console.log(`  Type: ${result.device_type?.display || 'N/A'}`);
        console.log(`  Site: ${result.site?.name || 'N/A'}`);
        console.log(`  Status: ${result.status?.label || 'N/A'}`);
        console.log(`  Serial: ${result.serial || 'N/A'}`);
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

// Sites commands
program
  .command('sites:list')
  .description('List sites')
  .option('--limit <number>', 'Number of items', '10')
  .option('--offset <number>', 'Offset position', '0')
  .option('--json', 'Output raw JSON response')
  .action(async (options) => {
    try {
      const result = await listSites({
        limit: parseInt(options.limit),
        offset: parseInt(options.offset)
      });

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(chalk.blue('Sites:'));
        result.results?.forEach(site => {
          console.log(`  • ${site.name} (ID: ${site.id}) - ${site.status?.label || 'N/A'}`);
        });
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('sites:get <id>')
  .description('Get site details')
  .option('--json', 'Output raw JSON response')
  .action(async (id, options) => {
    try {
      const result = await getSite(id);

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(chalk.blue('Site Details:'));
        console.log(`  Name: ${result.name}`);
        console.log(`  ID: ${result.id}`);
        console.log(`  Status: ${result.status?.label || 'N/A'}`);
        console.log(`  Facility: ${result.facility || 'N/A'}`);
        console.log(`  Region: ${result.region?.name || 'N/A'}`);
        console.log(`  Description: ${result.description || 'N/A'}`);
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

// Config show command
program
  .command('config:show')
  .description('Show current configuration')
  .action(() => {
    const config = loadConfig();
    console.log(JSON.stringify({
      baseUrl: config.baseUrl,
      apiKey: config.apiKey ? '***' + config.apiKey.slice(-4) : 'Not set'
    }, null, 2));
  });

export default function() {
  program.parse();
}
