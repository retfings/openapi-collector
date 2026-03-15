import chalk from 'chalk';
import inquirer from 'inquirer';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';

export async function deleteCommand(id: string) {
  const db = new Database(getDbPath());
  const api = db.getById(id);

  if (!api) {
    console.log(chalk.red(`API with ID "${id}" not found.`));
    return;
  }

  console.log(chalk.yellow(`Are you sure you want to delete "${api.name}"?`));
  const { confirm } = await inquirer.prompt([
    { type: 'confirm', name: 'confirm', message: 'This action cannot be undone', default: false }
  ]);

  if (!confirm) {
    console.log(chalk.gray('Cancelled.'));
    return;
  }

  db.delete(id);
  console.log(chalk.green(`✓ Successfully deleted "${api.name}"`));
}
