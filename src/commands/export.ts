import { Command } from 'commander';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';

interface ExportOptions {
  category?: string;
}

export async function exportCommand(file: string | undefined, options: Command & ExportOptions) {
  const db = new Database(getDbPath());
  let apis = db.export();

  if (options.category) {
    apis = apis.filter(api => api.category === options.category);
  }

  const outputPath = file || path.join(process.cwd(), 'apis-export.json');

  fs.writeFileSync(outputPath, JSON.stringify(apis, null, 2));
  console.log(chalk.green(`✓ Successfully exported ${apis.length} APIs to ${outputPath}`));
}
