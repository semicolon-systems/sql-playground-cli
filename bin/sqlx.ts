#!/usr/bin/env node

/**
 * SQL Playground CLI entry point
 */

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { explainCommand } from '../src/commands/explain.js';
import { planCommand } from '../src/commands/plan.js';
import { optimizeCommand } from '../src/commands/optimize.js';

yargs(hideBin(process.argv))
  .command(explainCommand)
  .command(planCommand)
  .command(optimizeCommand)
  .demandCommand()
  .strict()
  .help()
  .version('0.1.0')
  .parse();
