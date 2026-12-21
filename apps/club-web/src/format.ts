import type { Lang } from "./i18n";
import type { PublicMatch, PublicPlaceholder } from "./api";

const TIME_ZONE = "Europe/Stockholm";

function locale(lang: Lang) {
  return lang === "sv" ? "sv-SE" : "en-GB";
}

export function formatEventDate(iso: string, lang: Lang): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale(lang), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatShortDate(iso: string, lang: Lang): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale(lang), {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatEventTime(iso: string, lang: Lang): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale(lang), {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatEventDateRange(
  startsAt: string,
  endsAt: string,
  lang: Lang,
): string {
  const start = new Date(startsAt);
  const end = new Date(endsAt);
  if (Number.isNaN(start.getTime())) return startsAt;
  const startDay = new Intl.DateTimeFormat(locale(lang), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(start);
  const endDay = new Intl.DateTimeFormat(locale(lang), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(end);
  if (startDay === endDay) {
    return `${formatEventDate(startsAt, lang)} · ${formatEventTime(startsAt, lang)}–${formatEventTime(endsAt, lang)}`;
  }
  return `${formatEventDate(startsAt, lang)} ${formatEventTime(startsAt, lang)} – ${formatEventDate(endsAt, lang)} ${formatEventTime(endsAt, lang)}`;
}

export function formatUpdated(iso: string | undefined, lang: Lang): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale(lang), {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function isTeamFormat(formatId: string): boolean {
  return formatId === "fixed_partner_round_robin";
}

export function shortStandingName(name: string): string {
  return name
    .split(" / ")
    .map((person) => {
      const parts = person.trim().split(/\s+/).filter(Boolean);
      if (parts.length <= 1) return person.trim();
      return `${parts[0]} ${parts[parts.length - 1]!.slice(0, 1)}`;
    })
    .join(" / ");
}

export function matchSides(match: PublicMatch): {
  labelA: string;
  labelB: string;
} {
  return {
    labelA:
      match.sideA.length > 0
        ? match.sideA.map(shortStandingName).join(" / ")
        : "",
    labelB:
      match.sideB.length > 0
        ? match.sideB.map(shortStandingName).join(" / ")
        : "",
  };
}

function svBracketLabel(label: string): string {
  return label
    .replace(/^Quarterfinal/i, "Kvartsfinal")
    .replace(/^Semifinal/i, "Semifinal")
    .replace(/^Final$/i, "Final")
    .replace(/^Bronze match$/i, "Bronsmatch");
}

export function localizeBracketLabel(
  match: Pick<PublicMatch, "label" | "stage" | "isBronze">,
  lang: Lang,
): string | undefined {
  const isBronze = match.isBronze || match.stage === "bronze";
  const stage = isBronze ? "bronze" : match.stage;
  let label = match.label;
  if (!label) {
    if (stage === "quarterfinal") label = "Quarterfinal";
    else if (stage === "semifinal") label = "Semifinal";
    else if (stage === "final") label = "Final";
    else if (stage === "bronze") label = "Bronze match";
  }
  if (!label) return undefined;
  if (lang === "sv") return svBracketLabel(label);
  if (/^Quarterfinal$/i.test(label)) return "Quarterfinal";
  if (/^Semifinal$/i.test(label)) return "Semifinal";
  return label;
}

export function placeholderText(
  placeholder: PublicPlaceholder,
  lang: Lang,
): string {
  const prefix =
    lang === "sv"
      ? placeholder.kind === "winner"
        ? "Vinnare av"
        : "Förlorare av"
      : placeholder.kind === "winner"
        ? "Winner of"
        : "Loser of";
  const source =
    lang === "sv" ? svBracketLabel(placeholder.label) : placeholder.label;
  return `${prefix} ${source}`;
}

export function matchStateLabel(
  status: PublicMatch["status"],
  t: (key: "roundComplete" | "matchOpen" | "matchPending") => string,
): string {
  if (status === "complete") return t("roundComplete");
  if (status === "open") return t("matchOpen");
  return t("matchPending");
}

export function currentRoundForRounds(
  rounds: { round: number; matches: PublicMatch[] }[],
): number | null {
  if (rounds.length === 0) return null;
  const open = rounds.find((round) =>
    round.matches.some((match) => match.status === "open"),
  );
  if (open) return open.round;
  const pending = rounds.find((round) =>
    round.matches.some((match) => match.status === "pending"),
  );
  if (pending) return pending.round;
  return rounds[rounds.length - 1]?.round ?? null;
}
