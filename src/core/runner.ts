import { loadConfig } from './config.js'
import { publishNpm } from '../providers/npm.js'
import { publishGitHub } from '../providers/github.js'
import { colors } from '../utils/colors.js'

export async function runPipeline() {
  const config = loadConfig()

  const hasNpm = !!config.npm?.token
  const hasGitHub = !!config.github?.token

  if (!hasNpm && !hasGitHub) {
    console.error(colors.error('✖ No providers configured'))
    console.error(colors.warn('Add launchpad.json with npm and/or github tokens'))
    process.exit(1)
  }

  if (hasNpm) {
    await publishNpm(config.npm!.token)
  }

  if (hasGitHub) {
    await publishGitHub(config.github!.token)
  }

  console.log(colors.success('🚀 Launchpad publish finished'))
}
