import { Command } from 'commander';
import chalk from 'chalk';
import Table from 'cli-table3';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';

interface SearchOptions {
  category?: string;
  country?: string;
  auth?: string;
  pricing?: string;
}

export async function searchCommand(query: string, options: Command & SearchOptions) {
  const db = new Database(getDbPath());

  const searchOptions: any = { query };
  if (options.category) searchOptions.category = options.category;
  if (options.country) searchOptions.country = options.country;
  if (options.auth) searchOptions.auth = options.auth;
  if (options.pricing) searchOptions.pricing = options.pricing;

  const results = db.search(searchOptions);

  if (results.length === 0) {
    console.log(chalk.yellow('No APIs found matching your search.'));
    return;
  }

  const table = new Table({
    head: [chalk.cyan('ID'), chalk.cyan('Name'), chalk.cyan('Category'), chalk.cyan('Country'), chalk.cyan('Auth'), chalk.cyan('Pricing')],
    colWidths: [8, 25, 15, 12, 10, 10]
  });

  results.slice(0, 50).forEach(api => {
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
  console.log(chalk.gray(`\nFound ${results.length} APIs (showing ${Math.min(results.length, 50)})`));
  console.log(chalk.gray(`Use '${chalk.cyan('openapi search "<query>" --category <category>')}' to refine your search`));
}
