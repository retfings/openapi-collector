import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';
import { API, AuthType, PricingType } from '../types.js';

interface AddOptions {
  name?: string;
  url?: string;
  category?: string;
  country?: string;
  auth?: string;
  pricing?: string;
  docs?: string;
  tags?: string;
}

export async function addCommand(options: Command & AddOptions) {
  const db = new Database(getDbPath());

  const questions = [
    {
      type: 'input',
      name: 'name',
      message: 'API Name:',
      default: options.name || undefined,
      validate: (input: string) => input.length > 0 || 'Name is required'
    },
    {
      type: 'input',
      name: 'url',
      message: 'API Endpoint URL:',
      default: options.url || undefined,
      validate: (input: string) => {
        if (!input) return 'URL is required';
        try {
          new URL(input);
          return true;
        } catch {
          return 'Please enter a valid URL';
        }
      }
    },
    {
      type: 'input',
      name: 'category',
      message: 'Category (e.g., AI, Finance, Social):',
      default: options.category || undefined,
      validate: (input: string) => input.length > 0 || 'Category is required'
    },
    {
      type: 'input',
      name: 'country',
      message: 'Country of Origin:',
      default: options.country || 'US',
      validate: (input: string) => input.length > 0 || 'Country is required'
    },
    {
      type: 'list',
      name: 'auth',
      message: 'Authentication Type:',
      choices: ['none', 'apiKey', 'OAuth', 'OAuth2', 'Basic', 'JWT', 'mixed'],
      default: options.auth || 'apiKey'
    },
    {
      type: 'list',
      name: 'pricing',
      message: 'Pricing Model:',
      choices: ['free', 'freemium', 'paid', 'trial'],
      default: options.pricing || 'freemium'
    },
    {
      type: 'input',
      name: 'description',
      message: 'Description:',
      default: ''
    },
    {
      type: 'input',
      name: 'docs',
      message: 'Documentation URL:',
      default: options.docs || ''
    },
    {
      type: 'input',
      name: 'tags',
      message: 'Tags (comma-separated):',
      default: options.tags || '',
      filter: (input: string) => input.split(',').map((t: string) => t.trim()).filter((t: string) => t.length > 0)
    }
  ];

  const answers = await inquirer.prompt(questions);

  const api: API = {
    id: `api_${Date.now()}`,
    name: answers.name,
    description: answers.description || '',
    url: answers.url,
    category: answers.category,
    country: answers.country,
    auth: answers.auth as AuthType,
    https: answers.url.startsWith('https'),
    cors: 'unknown',
    pricing: answers.pricing as PricingType,
    link: answers.docs || answers.url,
    docs: answers.docs || undefined,
    tags: Array.isArray(answers.tags) ? answers.tags : [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.add(api);
  console.log(chalk.green(`✓ Successfully added "${api.name}" to the collection!`));
  console.log(chalk.gray(`  ID: ${api.id}`));
}
