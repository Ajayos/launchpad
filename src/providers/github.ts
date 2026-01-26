import { execa } from 'execa'
import { colors } from '../utils/colors.js'

export async function publishGitHub(token: string) {
  console.log(colors.info('🐙 Creating GitHub release...'))

  await execa(
    'gh',
    ['release', 'create', 'v$(node -p "require(\'./package.json\').version")', '--generate-notes'],
    {
      env: {
        ...process.env,
        GITHUB_TOKEN: token
      },
      shell: true,
      stdio: 'inherit'
    }
  )

  console.log(colors.success('✔ GitHub release created'))
}
