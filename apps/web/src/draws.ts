export type DrawMatch = {
  round: number;
  court: number;
  home: [string, string];
  away: [string, string];
};

export type DrawPool = {
  id: "a" | "b";
  players: string[];
  matches: DrawMatch[];
};

export type Draw = {
  id: string;
  date: string;
  league: string;
  pools: DrawPool[];
};

const red6Dec: Draw = {
  id: "2026-12-06",
  date: "2026-12-06",
  league: "red",
  pools: [
    {
      id: "a",
      players: ["Fredrik S", "Peter K", "Gustaf G", "Peter E", "Lasse T", "Niklas S", "Daniel G", "Patrik S"],
      matches: [
        { round: 1, court: 5, home: ["Fredrik S", "Patrik S"], away: ["Peter E", "Lasse T"] },
        { round: 1, court: 6, home: ["Peter K", "Daniel G"], away: ["Gustaf G", "Niklas S"] },
        { round: 2, court: 5, home: ["Fredrik S", "Niklas S"], away: ["Peter K", "Lasse T"] },
        { round: 2, court: 6, home: ["Gustaf G", "Patrik S"], away: ["Peter E", "Daniel G"] },
        { round: 3, court: 5, home: ["Fredrik S", "Gustaf G"], away: ["Peter K", "Peter E"] },
        { round: 3, court: 6, home: ["Lasse T", "Daniel G"], away: ["Niklas S", "Patrik S"] },
        { round: 4, court: 5, home: ["Fredrik S", "Daniel G"], away: ["Gustaf G", "Lasse T"] },
        { round: 4, court: 6, home: ["Peter K", "Patrik S"], away: ["Peter E", "Niklas S"] },
        { round: 5, court: 5, home: ["Fredrik S", "Peter K"], away: ["Gustaf G", "Peter E"] },
        { round: 5, court: 6, home: ["Lasse T", "Niklas S"], away: ["Daniel G", "Patrik S"] },
        { round: 6, court: 5, home: ["Fredrik S", "Lasse T"], away: ["Peter K", "Niklas S"] },
        { round: 6, court: 6, home: ["Gustaf G", "Daniel G"], away: ["Peter E", "Patrik S"] },
        { round: 7, court: 5, home: ["Fredrik S", "Peter E"], away: ["Peter K", "Gustaf G"] },
        { round: 7, court: 6, home: ["Lasse T", "Patrik S"], away: ["Niklas S", "Daniel G"] },
      ],
    },
    {
      id: "b",
      players: ["Stefan T", "Igor W", "Robert S", "André A", "Magnus S", "Anders E", "Mårre S", "Erik A"],
      matches: [
        { round: 1, court: 7, home: ["Stefan T", "Erik A"], away: ["André A", "Magnus S"] },
        { round: 1, court: 8, home: ["Igor W", "Mårre S"], away: ["Robert S", "Anders E"] },
        { round: 2, court: 7, home: ["Stefan T", "Anders E"], away: ["Igor W", "Magnus S"] },
        { round: 2, court: 8, home: ["Robert S", "Erik A"], away: ["André A", "Mårre S"] },
        { round: 3, court: 7, home: ["Stefan T", "Robert S"], away: ["Igor W", "André A"] },
        { round: 3, court: 8, home: ["Magnus S", "Mårre S"], away: ["Anders E", "Erik A"] },
        { round: 4, court: 7, home: ["Stefan T", "Mårre S"], away: ["Robert S", "Magnus S"] },
        { round: 4, court: 8, home: ["Igor W", "Erik A"], away: ["André A", "Anders E"] },
        { round: 5, court: 7, home: ["Stefan T", "Igor W"], away: ["Robert S", "André A"] },
        { round: 5, court: 8, home: ["Magnus S", "Anders E"], away: ["Mårre S", "Erik A"] },
        { round: 6, court: 7, home: ["Stefan T", "Magnus S"], away: ["Igor W", "Anders E"] },
        { round: 6, court: 8, home: ["Robert S", "Mårre S"], away: ["André A", "Erik A"] },
        { round: 7, court: 7, home: ["Stefan T", "André A"], away: ["Igor W", "Robert S"] },
        { round: 7, court: 8, home: ["Magnus S", "Erik A"], away: ["Anders E", "Mårre S"] },
      ],
    },
  ],
};

const draws = [red6Dec];

export function drawFor(date: string) {
  return draws.find((draw) => draw.date === date);
}
