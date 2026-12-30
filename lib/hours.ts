const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Podgorica', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

/** Restaurant 07:00–00:00, kitchen 07:00–23:30, whatever the visitor's own time zone. */
export function restaurantStatus(now: Date) {
  const [h, m] = clock.format(now).split(':').map(Number);
  const minutes = h * 60 + m;
  return { open: minutes >= 420, kitchen: minutes >= 420 && minutes < 1410 };
}

/** Whether something served only until a given hour can still be ordered. */
export const servedAt = (now: Date, until?: number) => !until || Number(clock.format(now).slice(0, 2)) < until;

export const timeOf = (ms: number) => clock.format(new Date(ms));

/** Calendar day in Podgorica as YYYY-MM-DD. */
export const dayOf = (ms: number) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Podgorica' }).format(new Date(ms));
