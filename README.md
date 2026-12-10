# GiggliusAutoOne

GTA 1 in a browser, powered by the [OpenGTA](https://github.com/emdzej/opengta) WebAssembly engine.

## How the integrated player works

- The site build checks out OpenGTA, builds `opengta.wasm`, vendors its gasm browser runtime, and packages the player under `/opengta/`.
- The root page embeds that player on the same site origin. It is not an external redirect or third-party game page.
- Players choose their own legally obtained GTA game folder or an **unzipped** supported installer folder containing `data1.cab` and `data2.cab`.
- The player can import game data into the browser's private Origin Private File System (OPFS), or run directly from the selected folder. Data and saves remain in that browser on that device; they are not uploaded to this repository.
- The OpenGTA engine is GPL-3.0. Its source and license remain available from the upstream project. This repository does not include Rockstar's proprietary game data.

## Build

GitHub Actions builds the WebAssembly engine and packages the browser runtime on pushes, pull requests, or manual workflow runs. The normal Vite build then copies `public/opengta/` into the deployed site.

**Compatibility:** OpenGTA supports the Windows 2002 re-release, not the original 1997 DOS edition or arbitrary GTA executables. The engine is actively developed; check [upstream status](https://opengta.emdzej.pl/guide/status) for current gameplay completeness.

## Credits

- [OpenGTA](https://github.com/emdzej/opengta), GPL-3.0
- Grand Theft Auto © DMA Design / Rockstar Games. OpenGTA is an independent reimplementation and is not affiliated with Rockstar Games.
