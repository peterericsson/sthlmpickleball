export const paths = {
  home: "/",
  ranking: "/ranking",
  history: "/historik",
  results: "/results",
  about: "/about",
  signup: "/about#signup",
  league: (id: string) => `/leagues/${id}`,
  result: (id: string) => `/results/${id}`,
  draw: (id: string) => `/events/${id}`,
  seed: (date: string) => `/events/seed/${date.replaceAll("-", "")}`,
};
