import { Command } from 'commander';
import chalk from 'chalk';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';

interface RandomOptions {
  category?: string;
}

export async function randomCommand(options: Command & RandomOptions) {
  const db = new Database(getDbPath());
  let apis = db.getAll();

  if (options.category) {
    apis = apis.filter(api => api.category === options.category);
  }

  if (apis.length === 0) {
    console.log(chalk.yellow('No APIs found.'));
    return;
  }

  const random = apis[Math.floor(Math.random() * apis.length)];

  console.log(chalk.cyan.bold('\n' + random.name));
  console.log(chalk.gray('─'.repeat(50)));
  console.log(chalk.white(`  URL: ${random.url}`));
  console.log(chalk.white(`  Category: ${random.category}`));
  console.log(chalk.white(`  Country: ${random.country}`));
  console.log(chalk.white(`  Auth: ${random.auth}`));
  console.log(chalk.white(`  Pricing: ${random.pricing}`));
  console.log(chalk.white(`  HTTPS: ${random.https ? chalk.green('Yes') : chalk.red('No')}`));
  if (random.description) {
    console.log(chalk.white(`  Description: ${random.description}`));
  }
  if (random.docs) {
    console.log(chalk.white(`  Docs: ${random.docs}`));
  }
  if (random.tags.length > 0) {
    console.log(chalk.white(`  Tags: ${random.tags.join(', ')}`));
  }
  console.log(chalk.gray(`  ID: ${random.id}`));
}
