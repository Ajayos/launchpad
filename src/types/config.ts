export interface NpmConfig {
  token: string
}

export interface GitHubConfig {
  token: string
}

export interface LaunchpadConfig {
  npm?: NpmConfig
  github?: GitHubConfig
}
