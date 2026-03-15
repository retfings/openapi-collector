import { Command } from 'commander';
import chalk from 'chalk';
import Table from 'cli-table3';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';

export async function categoriesCommand() {
  const db = new Database(getDbPath());
  const categories = db.getCategories();
  const apis = db.getAll();

  const table = new Table({
    head: [chalk.cyan('Category'), chalk.cyan('Count')],
    colWidths: [30, 10]
  });

  const categoryCount = new Map<string, number>();
  apis.forEach(api => {
    categoryCount.set(api.category, (categoryCount.get(api.category) || 0) + 1);
  });

  categories.sort().forEach(cat => {
    table.push([cat, categoryCount.get(cat) || 0]);
  });

  console.log(table.toString());
  console.log(chalk.gray(`\nTotal: ${categories.length} categories`));
}
