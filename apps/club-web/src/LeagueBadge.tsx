const COLORS: Record<string, string> = {
  red: "#D9534F",
  blue: "#4F8FE8",
  green: "#4FAE72",
  gold: "#E39A3C",
  purple: "#9B6AD6",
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
