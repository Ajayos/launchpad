#!/usr/bin/env node
import { Command } from 'commander'
import { runPipeline } from './core/runner.js'
import { colors } from './utils/colors.js'

const program = new Command()

program
  .name('launchpad')
  .description('Unified automation launchpad')
  .version('0.1.0')

program
  .command('publish')
  .description('Publish using configured providers')
  .action(async () => {
    try {
      await runPipeline()
    } catch (err) {
      console.error(err)
      process.exit(1)
    }
  })


program.parse()
