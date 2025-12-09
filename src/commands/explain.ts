/**
 * CLI explain command
 */

import { explainSQL } from '@sql-playground/sdk';
import { fingerprint } from '@sql-playground/engine';
import chalk from 'chalk';
import type { CommandModule } from 'yargs';

interface ExplainArgs {
  sql?: string;
  file?: string;
  json?: boolean;
  color?: boolean;
  dialect?: string;
  api?: string;
}

export const explainCommand: CommandModule<unknown, ExplainArgs> = {
  command: 'explain <sql|--file>',
  description: 'Explain a SQL query',
  builder: (yargs) =>
    yargs
      .positional('sql', { describe: 'SQL query to explain' })
      .option('file', {
        alias: 'f',
        describe: 'Read SQL from file',
        type: 'string',
      })
      .option('json', {
        alias: 'j',
        describe: 'Output as JSON',
        type: 'boolean',
        default: false,
      })
      .option('color', {
        describe: 'Colorize output',
        type: 'boolean',
        default: process.stdout.isTTY,
      })
      .option('dialect', {
        alias: 'd',
        describe: 'SQL dialect (postgres, mysql, sqlite)',
        type: 'string',
        default: 'postgres',
      })
      .option('api', {
        alias: 'a',
        describe: 'API endpoint',
        type: 'string',
        default: 'http://localhost:3000',
      }),
  handler: async (argv) => {
    const sql = argv.sql || (argv.file ? (await import('fs')).promises.readFile(argv.file, 'utf-8') : '');

    if (!sql) {
      console.error(chalk.red('✗ No SQL provided'));
      process.exit(1);
    }

    try {
      console.error(chalk.gray('⏳ Explaining query...'));

      const result = await explainSQL(sql, {
        dialect: (argv.dialect || 'postgres') as any,
        apiUrl: argv.api,
      });

      const fp = fingerprint(sql);

      if (argv.json) {
        console.log(JSON.stringify({ ...result, fingerprint: fp }, null, 2));
      } else {
        console.log();
        console.log(argv.color ? chalk.bold.blue('📊 Explanation') : 'Explanation');
        console.log(argv.color ? chalk.gray('━'.repeat(50)) : '─'.repeat(50));
        console.log(result.summary);
        console.log();

        if (result.walkthrough.length > 0) {
          console.log(argv.color ? chalk.bold.blue('📝 Steps') : 'Steps');
          console.log(argv.color ? chalk.gray('━'.repeat(50)) : '─'.repeat(50));
          result.walkthrough.forEach((step, i) => {
            console.log(`${i + 1}. ${step}`);
          });
          console.log();
        }

        if (result.optimizations.length > 0) {
          console.log(argv.color ? chalk.bold.yellow('⚡ Optimizations') : 'Optimizations');
          console.log(argv.color ? chalk.gray('━'.repeat(50)) : '─'.repeat(50));
          result.optimizations.forEach((opt) => {
            const severityColor = {
              high: 'red',
              medium: 'yellow',
              low: 'green',
            }[opt.severity] as any;
            const severity = argv.color ? chalk[severityColor](opt.severity.toUpperCase()) : opt.severity;
            console.log(`[${severity}] ${opt.title}`);
            console.log(`  Reason: ${opt.reason}`);
            console.log(`  Impact: ${opt.estimatedImpact}`);
            console.log();
          });
        }

        console.log(argv.color ? chalk.bold.blue('🔍 Metadata') : 'Metadata');
        console.log(argv.color ? chalk.gray('━'.repeat(50)) : '─'.repeat(50));
        console.log(`Fingerprint: ${fp.hash}`);
        console.log(`Tables: ${fp.tables.join(', ')}`);
        console.log(`Confidence: ${result.confidence}`);
        console.log(`Cached: ${(result as any).cached ? 'yes' : 'no'}`);
      }
    } catch (error) {
      console.error(chalk.red(`✗ Error: ${error instanceof Error ? error.message : String(error)}`));
      process.exit(1);
    }
  },
};
