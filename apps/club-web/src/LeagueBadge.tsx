const COLORS: Record<string, string> = {
  black: "#1C1C1C",
  red: "#D9534F",
  blue: "#4F8FE8",
  green: "#4FAE72",
};

export function LeagueColorDot({ colorKey }: { colorKey: string }) {
  return (
    <span
      className="league-color-dot"
      style={{ backgroundColor: COLORS[colorKey] ?? colorKey }}
      aria-hidden
    />
  );
}
