/** Path stamp for a seed page, for example 20261206. */
export function seedStamp(date: string) {
  return date.replaceAll("-", "");
}

export function seedPath(date: string) {
  return `/events/seed/${seedStamp(date)}`;
}

/** ISO date from a seed URL stamp. Empty when the stamp is not a real day. */
export function seedDate(stamp: string | undefined) {
  if (!stamp || !/^\d{8}$/.test(stamp)) return "";
  const year = Number(stamp.slice(0, 4));
  const month = Number(stamp.slice(4, 6));
  const day = Number(stamp.slice(6, 8));
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return "";
  return `${stamp.slice(0, 4)}-${stamp.slice(4, 6)}-${stamp.slice(6, 8)}`;
}
