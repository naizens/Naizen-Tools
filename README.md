# Naizen Tools

A collection of iRacing and gaming utilities built with Electron, React, and TypeScript.

## Features

- **Anti-AFK** — automatically prevents inactivity kicks
- **Macros** — Auto Clicker and Auto Key with configurable hotkeys
- **iRacing Screenshot** — take high-resolution screenshots (up to 8K) with automatic watermark crop and gallery
- **iRacing Apps** — launch and manage companion apps automatically with iRacing start/stop
- **Config Profiles** — save and switch iRacing `.ini` config sets with a built-in editor
- **Monitor Tool** — change resolution and refresh rate per monitor with Desktop/iRacing presets
- **Word to PDF** — batch-convert `.docx` files to PDF via drag & drop

## Download

Get the latest installer from [Releases](https://github.com/naizens/Naizen-Tools/releases).

## Development

```bash
npm install
npm run dev
```

```bash
npm run build  # production build
npm run dist   # build installer
npm run lint   # ESLint check
```

## Stack

| | |
|---|---|
| Electron | 42 |
| React | 19 |
| TypeScript | 6 |
| Tailwind CSS | 4 |
| Vite / electron-vite | 7 / 5 |
| Zustand | 5 |

## Troubleshooting

### `Error: Electron uninstall` when running `npm run dev`

The Electron binary is downloaded lazily and may be missing after a fresh `npm install` on a new machine or after a major version upgrade.

**Fix:**
```bash
node node_modules/electron/install.js
npm run dev
```

## References & Acknowledgements

Parts of this project were inspired by or built with reference to the following open-source projects:

| Project | Author | License |
|---------|--------|---------|
| [iracing-screenshot-tool](https://github.com/svglol/iracing-screenshot-tool) | svglol | [MIT](https://github.com/svglol/iracing-screenshot-tool/blob/master/LICENSE) |
| [irsdk-node](https://github.com/bengsfort/irsdk-node) | bengsfort | [MIT](https://github.com/bengsfort/irsdk-node/blob/main/LICENSE) |
| [irHub](https://github.com/Marijn17s/irHub) | Marijn17s | [BSD-3-Clause-Clear](https://github.com/Marijn17s/irHub?tab=BSD-3-Clause-Clear-1-ov-file) |

## Key Dependencies

| Package | License |
|---------|---------|
| [Electron](https://github.com/electron/electron) | MIT |
| [React](https://github.com/facebook/react) | MIT |
| [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) | MIT |
| [Lucide](https://github.com/lucide-icons/lucide) | ISC |
| [Zustand](https://github.com/pmndrs/zustand) | MIT |
| [sharp](https://github.com/lovell/sharp) | Apache-2.0 |
| [koffi](https://github.com/Koromix/koffi) | LGPL-3.0 |
| [uiohook-napi](https://github.com/SnosMe/uiohook-napi) | MIT |
| [nut-tree-fork](https://github.com/nut-tree-fork/nut.js) | MIT |
| [node-window-manager](https://github.com/nicktindall/node-window-manager) | MIT |
| [electron-builder](https://github.com/electron-userland/electron-builder) | MIT |
| [electron-vite](https://github.com/alex8088/electron-vite) | MIT |
| [electron-updater](https://github.com/electron-userland/electron-builder) | MIT |

## License

MIT — see [LICENSE](LICENSE) for details.
