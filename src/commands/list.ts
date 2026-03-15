import { Command } from 'commander';
import chalk from 'chalk';
import Table from 'cli-table3';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';

interface ListOptions {
  category?: string;
  country?: string;
  limit?: string;
}

export async function listCommand(options: Command & ListOptions) {
  const db = new Database(getDbPath());

  let apis = db.getAll();

  if (options.category) {
    apis = apis.filter(api => api.category === options.category);
  }

  if (options.country) {
    apis = apis.filter(api => api.country === options.country);
  }

  const limit = Number(options.limit) || 50;

  if (apis.length === 0) {
    console.log(chalk.yellow('No APIs found.'));
    return;
  }

  const table = new Table({
    head: [chalk.cyan('ID'), chalk.cyan('Name'), chalk.cyan('Category'), chalk.cyan('Country'), chalk.cyan('Auth'), chalk.cyan('Pricing')],
    colWidths: [8, 25, 15, 12, 10, 10]
  });

  apis.slice(0, limit).forEach(api => {
    table.push([
      api.id,
      api.name.substring(0, 23),
      api.category,
      api.country,
      api.auth,
      api.pricing
    ]);
  });

  console.log(table.toString());
  console.log(chalk.gray(`\nTotal: ${apis.length} APIs (showing ${Math.min(apis.length, limit)})`));
  console.log(chalk.gray(`Use '${chalk.cyan('openapi list --category <category>')}' to filter by category`));
}
