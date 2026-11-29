import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ACCESSORIES } from './index.ts';
import { ACCESSORY_SLOTS, christmasActive, seasonalAccessory, withChristmas, withSeasonal } from './seasonal.ts';
import { wrapBalanced } from './font.ts';
import { SPEECH_TEXT_W } from './overlay.ts';

const day = (m: number, d: number) => new Date(2026, m - 1, d, 12);

describe('seasonalAccessory', () => {
  it('Natal: 15 a 26 de dezembro', () => {
    expect(seasonalAccessory(day(12, 14))).toBeNull();
    expect(seasonalAccessory(day(12, 15))).toBe('gorro-natal');
    expect(seasonalAccessory(day(12, 25))).toBe('gorro-natal');
    expect(seasonalAccessory(day(12, 26))).toBe('gorro-natal');
    expect(seasonalAccessory(day(12, 27))).toBeNull();
  });
  it('Halloween: 25 a 31 de outubro', () => {
    expect(seasonalAccessory(day(10, 24))).toBeNull();
    expect(seasonalAccessory(day(10, 25))).toBe('chapeu-bruxa');
    expect(seasonalAccessory(day(10, 31))).toBe('chapeu-bruxa');
    expect(seasonalAccessory(day(11, 1))).toBeNull();
  });
  it('Ano Novo: 31/dez a 2/jan', () => {
    expect(seasonalAccessory(day(12, 30))).toBeNull();
    expect(seasonalAccessory(day(12, 31))).toBe('chapeu-festa');
    expect(seasonalAccessory(day(1, 1))).toBe('chapeu-festa');
    expect(seasonalAccessory(day(1, 2))).toBe('chapeu-festa');
    expect(seasonalAccessory(day(1, 3))).toBeNull();
  });
  it('dia comum não tem acessório', () => {
    expect(seasonalAccessory(day(6, 15))).toBeNull();
  });
});

describe('withSeasonal', () => {
  it('desligado não muda nada', () => {
    expect(withSeasonal([], false, day(12, 25))).toEqual([]);
  });
  it('ligado e na data: acrescenta o da data', () => {
    expect(withSeasonal([], true, day(12, 25))).toEqual(['gorro-natal']);
    expect(withSeasonal(['oculos'], true, day(10, 28))).toEqual(['oculos', 'chapeu-bruxa']);
  });
  it('fora da data não acrescenta', () => {
    expect(withSeasonal(['oculos'], true, day(6, 1))).toEqual(['oculos']);
  });
  it('a escolha da pessoa no mesmo espaço vence', () => {
    expect(withSeasonal(['coroa'], true, day(12, 25))).toEqual(['coroa']);
    expect(withSeasonal(['coroa', 'oculos'], true, day(10, 30))).toEqual(['coroa', 'oculos']);
  });
  it('não duplica nem altera a lista original', () => {
    const base = ['gorro-natal'];
    expect(withSeasonal(base, true, day(12, 25))).toEqual(['gorro-natal']);
    withSeasonal(base, true, day(12, 25));
    expect(base).toEqual(['gorro-natal']);
  });
});

describe('christmasActive', () => {
  it('vale de 1 a 26 de dezembro', () => {
    expect(christmasActive(day(11, 30))).toBe(false);
    expect(christmasActive(day(12, 1))).toBe(true);
    expect(christmasActive(day(12, 26))).toBe(true);
    expect(christmasActive(day(12, 27))).toBe(false);
    expect(christmasActive(day(1, 1))).toBe(false);
  });
  it('usa o dia local, do primeiro ao último minuto', () => {
    expect(christmasActive(new Date(2026, 10, 30, 23, 59))).toBe(false);
    expect(christmasActive(new Date(2026, 11, 1, 0, 0))).toBe(true);
    expect(christmasActive(new Date(2026, 11, 26, 23, 59))).toBe(true);
    expect(christmasActive(new Date(2026, 11, 27, 0, 0))).toBe(false);
  });
});

describe('withChristmas', () => {
  const both = ['gorro-natal', 'cachecol'];
  it('ligado e no período: gorro e cachecol', () => {
    expect(withChristmas([], true, day(12, 1))).toEqual(both);
    expect(withChristmas([], true, day(12, 26))).toEqual(both);
    expect(withChristmas(['oculos'], true, day(12, 10))).toEqual(['oculos', ...both]);
  });
  it('fora do período não muda nada', () => {
    expect(withChristmas(['oculos'], true, day(11, 30))).toEqual(['oculos']);
    expect(withChristmas([], true, day(12, 27))).toEqual([]);
  });
  it('desligado não muda nada', () => {
    expect(withChristmas([], false, day(12, 25))).toEqual([]);
  });
  it('a escolha da pessoa vence, espaço por espaço', () => {
    expect(withChristmas(['coroa'], true, day(12, 25))).toEqual(['coroa', 'cachecol']);
    expect(withChristmas(['laco'], true, day(12, 25))).toEqual(['laco', 'gorro-natal']);
    expect(withChristmas(['chifres-rena', 'capa'], true, day(12, 25))).toEqual(['chifres-rena', 'capa']);
    expect(withChristmas(['nariz-rena'], true, day(12, 25))).toEqual(['nariz-rena', ...both]);
  });
  it('não duplica nem altera a lista original', () => {
    const base = ['cachecol', 'gorro-natal'];
    expect(withChristmas(base, true, day(12, 25))).toEqual(['cachecol', 'gorro-natal']);
    const empty: string[] = [];
    withChristmas(empty, true, day(12, 25));
    expect(empty).toEqual([]);
  });
  it('depois do acessório sazonal, não repete o gorro nem tira a escolha da pessoa', () => {
    const date = day(12, 20);
    expect(withChristmas(withSeasonal([], true, date), true, date)).toEqual(both);
    expect(withChristmas(withSeasonal(['coroa'], true, date), true, date)).toEqual(['coroa', 'cachecol']);
  });
});

describe('frases de Natal no balão (src-tauri/src/speech.rs)', () => {
  const rust = readFileSync(new URL('../../src-tauri/src/speech.rs', import.meta.url), 'utf8');
  const phrases = [...rust.matchAll(/const XMAS_\w+: &\[&str\] = &\[([^\]]*)\];/g)]
    .flatMap((m) => [...m[1]!.matchAll(/"([^"]+)"/g)].map((x) => x[1]!));
  const countdown = [...Array.from({ length: 22 }, (_, i) => `Faltam ${i + 2} dias pro Natal!`), 'Falta 1 dia pro Natal!'];

  it('cabem inteiras em 2 linhas', () => {
    expect(phrases.length).toBeGreaterThan(15);
    for (const p of [...phrases, ...countdown]) expect(wrapBalanced(p, SPEECH_TEXT_W, 2).join(' '), p).toBe(p);
  });
});

describe('espelho dos espaços com o Rust', () => {
  const rust = readFileSync(new URL('../../src-tauri/src/look.rs', import.meta.url), 'utf8');
  const block = /pub const ACCESSORIES[^=]*= \[([\s\S]*?)\];/.exec(rust)![1]!;
  const pairs = [...block.matchAll(/\("([^"]+)",\s*"([^"]+)"\)/g)].map((x) => [x[1]!, x[2]!] as const);

  it('ACCESSORY_SLOTS bate com look.rs', () => {
    expect(Object.fromEntries(pairs)).toEqual({ ...ACCESSORY_SLOTS });
  });
  it('todo acessório desenhado tem espaço', () => {
    for (const a of ACCESSORIES) expect(ACCESSORY_SLOTS[a.id], a.id).toBeDefined();
  });
});
