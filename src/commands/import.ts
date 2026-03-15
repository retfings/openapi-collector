import { Command } from 'commander';
import chalk from 'chalk';
import fs from 'fs';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';

interface ImportOptions {
  merge?: boolean;
}

export async function importCommand(file: string, options: Command & ImportOptions) {
  const db = new Database(getDbPath());

  if (!fs.existsSync(file)) {
    console.log(chalk.red(`File "${file}" not found.`));
    return;
  }

  try {
    const content = fs.readFileSync(file, 'utf-8');
    const apis = JSON.parse(content);

    if (!Array.isArray(apis)) {
      console.log(chalk.red('Invalid format: expected an array of APIs'));
      return;
    }

    const count = db.import(apis, !!options.merge);
    console.log(chalk.green(`✓ Successfully imported ${count} APIs from ${file}`));
  } catch (error) {
    console.log(chalk.red(`Failed to import: ${error}`));
  }
}
