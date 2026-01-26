# 🚀 Launchpad

**Launchpad** is a unified automation tool for building, releasing, and deploying projects across modern developer platforms — starting with **npm** and **GitHub**, and designed to grow into much more.

It is configuration-driven, CLI-first, and built for DevOps workflows.

---

## ✨ Features

- 📦 Publish npm packages
- 🐙 Create GitHub releases
- 🔑 Token-based authentication
- 🧠 Smart provider detection
- 🎨 Colored CLI output (auto-detects terminal support)
- 🧩 Extensible provider architecture
- ⚡ Built with TypeScript

---

## 📦 Installation

```bash
npm install -g @ajayos/launchpad
````

Or as a dev dependency:

```bash
npm install --save-dev @ajayos/launchpad
```

---

## 🚀 Usage

From your project root:

```bash
launchpad publish
```

Launchpad automatically detects configured providers and publishes accordingly.

---

## ⚙️ Configuration

Create a `launchpad.json` file in the **root of your project**.

### Example

```json
{
  "npm": {
    "token": "NPM_TOKEN"
  },
  "github": {
    "token": "GITHUB_TOKEN"
  }
}
```

### How it works

| Configuration found | Action                |
| ------------------- | --------------------- |
| `npm` only          | Publish to npm        |
| `github` only       | Create GitHub release |
| `npm + github`      | Publish to both       |
| none                | Error with guidance   |

---

## 🔐 Security

* Tokens are **never hardcoded**
* Keep `launchpad.json` out of version control:

  ```gitignore
  launchpad.json
  ```
* Environment variable support can be added for CI pipelines

---

## 🧩 CLI Commands

```bash
launchpad publish   # Publish using configured providers
```

More commands coming soon.

---

## 🛠️ Requirements

* Node.js **>= 18**
* For GitHub publishing:

  * `gh` CLI installed
  * Authenticated GitHub session

---

## 🧭 Roadmap

* Docker image build & push
* GitHub Pages deployment
* Version bump automation
* Plugin system
* CI/CD presets
* `--dry-run` and `--verbose` modes

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a feature branch
3. Submit a pull request

---

## 📄 License

Apache License 2.0 © Ajay O S
See [`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE) for details.
