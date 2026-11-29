---
title: "Quato continua em pixel art: o redesenho 3D foi feito e descartado"
author: Matt8741
date: 2026-11-29
branch: natal
cost: { minutes: 3, tokens: 356453 }
touches:
  - src/sprites/snow.ts
  - src/crumb/art.ts
  - src/sprites/accessories.ts
  - src/sprites/seasonal.ts
  - src-tauri/src/speech.rs
---

## Decided
- O pato fica em pixel art: a decisão veio depois de ver o 3D pronto. Ficou só o Tema de Natal, desenhado em pixel art (src/sprites/snow.ts, COOKIE em src/crumb/art.ts, acessórios novos em src/sprites/accessories.ts).
## Tried and ruled out
- Trocar o pixel art por 3D com three.js (a queixa inicial era "muito pixelado"). O motivo da desistência não foi dito. No Mac, em release, o 3D gastou ~5-8% de CPU contra ~2% do pixel art. O trabalho ficou num git stash local ("quato 3D + natal").
## Watch out
- O Tema de Natal (1 a 26/dez) é independente dos "Acessórios sazonais" e vem ligado; a regra está duplicada em src/sprites/seasonal.ts e src-tauri/src/speech.rs.
- Para testar fora de época em dev: QUATO_DATE (Rust) e VITE_QUATO_DATE (TypeScript).
