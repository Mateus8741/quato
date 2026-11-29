---
title: "Publicar o Quato: o app de Mac precisa ser reassinado (ad-hoc) antes de zipar"
author: Matt8741
date: 2026-11-29
branch: main
cost: { minutes: 10, tokens: 177476 }
touches:
  - scripts/gen-site-data.ts
  - README.md
  - package.json
  - src-tauri/Cargo.lock
  - src-tauri/Cargo.toml
  - src-tauri/src/actions.rs
  - src-tauri/src/commands.rs
  - src-tauri/src/config.rs
  - src-tauri/src/events.rs
  - src-tauri/src/lib.rs
---

## Decided
- Depois de `pnpm tauri build --bundles app`: `codesign --force --deep --sign - Quato.app` e só então `ditto -c -k --norsrc --noextattr --keepParent` para dist-release/Quato-macOS-arm64.zip. Windows portátil: pasta Quato/ com Quato.exe e WebView2Loader.dll.
- O site é outro repositório (site/); push na main dele dispara o Coolify sozinho (app quato-site) e leva cerca de 1 minuto.
- O tema de Natal do site liga sozinho de 25/nov a 26/dez (site/assets/theme-init.js; ?natal=0 e ?natal=1 forçam).
## Watch out
- Sem reassinar, `codesign --verify` falha ("code has no resources but signature indicates they must be present"); o zip da 0.4.0 saiu assim.
- O build do Windows reescreve src-tauri/gen/schemas/windows-schema.json: descartar essa mudança.
- og-image.png (gerada por scripts/gen-site-data.ts) está com tema de Natal e não volta sozinha depois de dezembro.
