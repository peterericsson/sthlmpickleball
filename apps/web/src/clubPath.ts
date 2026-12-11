/** The public club page lives on the domain root, outside the /sthlm app. */
export function isClubSite(pathname: string) {
  return pathname.replace(/\/$/, "") === "/sthlm-pickleball-club";
}
