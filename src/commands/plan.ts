/**
 * CLI plan command (stub)
 */

import chalk from 'chalk';
import type { CommandModule } from 'yargs';

export const planCommand: CommandModule = {
  command: 'plan <sql>',
  description: 'Show execution plan for a query',
  handler: () => {
    console.log(chalk.yellow('ℹ  plan command not yet implemented'));
    console.log('Use: sqlx explain --help');
  },
};
