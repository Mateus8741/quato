import { describe, expect, it } from 'vitest';
import { snowPixels } from './snow.ts';
import { SIZE } from './types.ts';

describe('neve', () => {
  it('é determinística e fica dentro do quadro', () => {
    for (let t = 0; t < 200; t++) {
      const flakes = snowPixels(t);
      expect(flakes).toEqual(snowPixels(t));
      for (const p of flakes) {
        expect(p.x).toBeGreaterThanOrEqual(0);
        expect(p.x).toBeLessThan(SIZE);
        expect(p.y).toBeGreaterThanOrEqual(0);
        expect(p.y).toBeLessThan(SIZE);
      }
    }
  });

  it('cai com o tempo', () => {
    const highest = (t: number) => snowPixels(t).filter((p) => p.x <= 3).map((p) => p.y);
    expect(Math.min(...highest(4))).toBeGreaterThan(Math.min(...highest(0)));
  });
});
