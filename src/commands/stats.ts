import { Command } from 'commander';
import chalk from 'chalk';
import Table from 'cli-table3';
import { Database } from '../database.js';
import { getDbPath } from '../utils/config.js';

export async function statsCommand() {
  const db = new Database(getDbPath());
  const apis = db.getAll();

  const total = apis.length;
  const categories = db.getCategories();
  const countries = db.getCountries();

  const authTypes = new Map<string, number>();
  const pricingTypes = new Map<string, number>();
  const httpsCount = apis.filter(a => a.https).length;

  apis.forEach(api => {
    authTypes.set(api.auth, (authTypes.get(api.auth) || 0) + 1);
    pricingTypes.set(api.pricing, (pricingTypes.get(api.pricing) || 0) + 1);
  });

  console.log(chalk.cyan.bold('\n📊 OpenAPI Collector Statistics'));
  console.log(chalk.gray('═'.repeat(50)));

  console.log(chalk.white(`\n  Total APIs: ${chalk.green.bold(total.toString())}`));
  console.log(chalk.white(`  Categories: ${chalk.yellow(categories.length.toString())}`));
  console.log(chalk.white(`  Countries: ${chalk.yellow(countries.length.toString())}`));
  console.log(chalk.white(`  HTTPS Enabled: ${chalk.green(`${httpsCount}/${total}`)}`));

  const authTable = new Table({
    head: [chalk.cyan('Auth Type'), chalk.cyan('Count')],
    colWidths: [15, 10]
  });
  Array.from(authTypes.entries()).sort((a, b) => b[1] - a[1]).forEach(([type, count]) => {
    authTable.push([type, count]);
  });
  console.log('\n' + authTable.toString());

  const pricingTable = new Table({
    head: [chalk.cyan('Pricing'), chalk.cyan('Count')],
    colWidths: [15, 10]
  });
  Array.from(pricingTypes.entries()).sort((a, b) => b[1] - a[1]).forEach(([type, count]) => {
    pricingTable.push([type, count]);
  });
  console.log('\n' + pricingTable.toString());

  const topCountries = new Map<string, number>();
  apis.forEach(api => {
    topCountries.set(api.country, (topCountries.get(api.country) || 0) + 1);
  });
  const countryTable = new Table({
    head: [chalk.cyan('Country'), chalk.cyan('Count')],
    colWidths: [15, 10]
  });
  Array.from(topCountries.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10).forEach(([country, count]) => {
    countryTable.push([country, count]);
  });
  console.log('\n' + countryTable.toString() + '\n');
}
