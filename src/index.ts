#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

import { searchCommand } from './commands/search.js';
import { listCommand } from './commands/list.js';
import { addCommand } from './commands/add.js';
import { deleteCommand } from './commands/delete.js';
import { exportCommand } from './commands/export.js';
import { importCommand } from './commands/import.js';
import { categoriesCommand } from './commands/categories.js';
import { randomCommand } from './commands/random.js';
import { statsCommand } from './commands/stats.js';

const program = new Command();

program
  .name('openapi')
  .description(chalk.cyan('A CLI tool to collect and manage open APIs from around the world'))
  .version('1.0.0');

program
  .command('search <query>')
  .description('Search APIs by name, description, or tags')
  .option('-c, --category <category>', 'Filter by category')
  .option('--country <country>', 'Filter by country')
  .option('--auth <auth>', 'Filter by auth type')
  .option('--pricing <pricing>', 'Filter by pricing')
  .action(searchCommand);

program
  .command('list')
  .description('List all APIs')
  .option('-c, --category <category>', 'Filter by category')
  .option('--country <country>', 'Filter by country')
  .option('--limit <limit>', 'Limit number of results')
  .action(listCommand);

program
  .command('add')
  .description('Add a new API to the collection')
  .option('--name <name>', 'API name')
  .option('--url <url>', 'API endpoint URL')
  .option('--category <category>', 'API category')
  .option('--country <country>', 'Country of origin')
  .option('--auth <auth>', 'Authentication type')
  .option('--pricing <pricing>', 'Pricing model')
  .option('--docs <docs>', 'Documentation URL')
  .option('--tags <tags>', 'Comma-separated tags')
  .action(addCommand);

program
  .command('delete <id>')
  .description('Delete an API by ID')
  .action(deleteCommand);

program
  .command('export [file]')
  .description('Export APIs to JSON file')
  .option('--category <category>', 'Export only specific category')
  .action(exportCommand);

program
  .command('import <file>')
  .description('Import APIs from JSON file')
  .option('--merge', 'Merge with existing data')
  .action(importCommand);

program
  .command('categories')
  .description('List all categories')
  .action(categoriesCommand);

program
  .command('random')
  .description('Show a random API')
  .option('-c, --category <category>', 'Filter by category')
  .action(randomCommand);

program
  .command('stats')
  .description('Show collection statistics')
  .action(statsCommand);

program.parse();
