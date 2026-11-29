/** Data de hoje. Em desenvolvimento, VITE_QUATO_DATE=AAAA-MM-DD finge outro dia (o Rust usa QUATO_DATE). */
export function today(): Date {
  const fake = import.meta.env.DEV ? (import.meta.env.VITE_QUATO_DATE as string | undefined) : undefined;
  const m = fake?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12) : new Date();
}
