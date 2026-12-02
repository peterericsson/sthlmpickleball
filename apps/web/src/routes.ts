export const paths = {
  home: "/",
  ranking: "/ranking",
  results: "/results",
  about: "/about",
  signup: "/about#signup",
  league: (id: string) => `/leagues/${id}`,
  result: (id: string) => `/results/${id}`,
  seed: (id: string) => `/events/${id}/seed`,
};
