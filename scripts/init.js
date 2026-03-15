#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create data directory in user's home
const os = await import('os');
const dataDir = path.join(os.default.homedir(), '.openapi-collector');
const dbPath = path.join(dataDir, 'apis.json');

// Ensure directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Copy initial data if database doesn't exist
if (!fs.existsSync(dbPath)) {
  const initialDataPath = path.join(__dirname, '../data/apis.json');
  if (fs.existsSync(initialDataPath)) {
    const data = fs.readFileSync(initialDataPath, 'utf-8');
    fs.writeFileSync(dbPath, data);
    const apis = JSON.parse(data);
    console.log(chalk.green(`✓ Initialized database with ${apis.length} APIs`));
    console.log(chalk.gray(`  Location: ${dbPath}`));
  }
} else {
  console.log(chalk.gray(`Database already exists at: ${dbPath}`));
}
