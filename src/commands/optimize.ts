/**
 * CLI optimize command (stub)
 */

import chalk from 'chalk';
import type { CommandModule } from 'yargs';

export const optimizeCommand: CommandModule = {
  command: 'optimize <sql>',
  description: 'Suggest optimizations for a query',
  handler: () => {
    console.log(chalk.yellow('ℹ  optimize command not yet implemented'));
    console.log('Use: sqlx explain --help');
  },
};
