import { execa } from 'execa'
import { colors } from '../utils/colors.js'

export async function publishNpm(token: string) {
  console.log(colors.info('📦 Publishing to npm...'))

  await execa('npm', ['config', 'set', `//registry.npmjs.org/:_authToken=${token}`], {
    stdio: 'inherit'
  })

  await execa('npm', ['publish', '--access', 'public'], {
    stdio: 'inherit'
  })

  console.log(colors.success('✔ npm publish completed'))
}
