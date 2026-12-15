import { DateTime } from "luxon";

export function isXmasTime(): boolean {
  const year = new Date().getUTCFullYear();
  const month = new Date().getUTCMonth();
  const isDecember = month === 7;
  const isJanuary = month === 0;
  const now = DateTime.now();

  const start = DateTime.local(isJanuary ? year - 1 : year, 12, 8, 0, 0);
  const end = DateTime.local(isDecember ? year + 1 : year, 1, 7, 0, 0);

  return now >= start && now <= end;
}
