import fs from 'fs'
import path from 'path'
import { LaunchpadConfig } from '../types/config.js'

export function loadConfig(): LaunchpadConfig {
  const configPath = path.resolve(process.cwd(), '.launchpad.json')

  if (!fs.existsSync(configPath)) {
    return {}
  }

  const raw = fs.readFileSync(configPath, 'utf-8')
  return JSON.parse(raw) as LaunchpadConfig
}
