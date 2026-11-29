// Neve de Natal em pixel art: função pura do instante (`tick`), sem estado nem sorteio.
import { SIZE } from './types.ts';

export interface SnowPixel {
  x: number;
  y: number;
  color: string;
}

/** Quadros de neve por segundo: cada quadro os flocos descem um passo. */
export const SNOW_FPS = 4;

/** Branco no meio; o azulado em volta faz o floco aparecer também em fundo claro. */
const CORE = '#ffffff';
const EDGE = '#8fbbe8';

/** Coluna, altura inicial, pixels por quadro e se o floco é grande (cruz). */
const FLAKES: readonly { x: number; y: number; speed: number; big: boolean }[] = [
  { x: 2, y: 3, speed: 1, big: true },
  { x: 6, y: 19, speed: 0.5, big: false },
  { x: 11, y: 9, speed: 0.75, big: false },
  { x: 15, y: 27, speed: 0.5, big: false },
  { x: 20, y: 1, speed: 0.75, big: false },
  { x: 25, y: 14, speed: 0.5, big: false },
  { x: 28, y: 23, speed: 1, big: true },
  { x: 30, y: 7, speed: 0.5, big: false },
];

/** Balanço de um lado para o outro. */
const SWAY = [0, 0, 1, 1, 0, 0, -1, -1];

export function snowPixels(tick: number): SnowPixel[] {
  const out: SnowPixel[] = [];
  const put = (x: number, y: number, color: string) => {
    if (x >= 0 && x < SIZE && y >= 0 && y < SIZE) out.push({ x, y, color });
  };
  FLAKES.forEach((f, i) => {
    const x = f.x + SWAY[(Math.floor(tick / 2) + i * 3) % SWAY.length]!;
    const y = Math.floor(f.y + tick * f.speed) % SIZE;
    if (f.big) {
      put(x, y, CORE);
      put(x - 1, y, EDGE);
      put(x + 1, y, EDGE);
      put(x, y - 1, EDGE);
      put(x, y + 1, EDGE);
    } else {
      put(x, y, i % 2 ? CORE : EDGE);
      if (i % 2) put(x, y + 1, EDGE);
    }
  });
  return out;
}
