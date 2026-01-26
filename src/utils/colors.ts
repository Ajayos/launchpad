import pc from 'picocolors'

export const colors = {
  title: (text: string) => pc.bold(pc.cyan(text)),
  info: (text: string) => pc.blue(text),
  success: (text: string) => pc.green(text),
  warn: (text: string) => pc.yellow(text),
  error: (text: string) => pc.red(text)
}
