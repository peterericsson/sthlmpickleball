import { useI18n } from "./i18n";
import { leagues } from "./leagues";

export function LeagueJump({ current }: { current: string }) {
  const { t } = useI18n();

  return (
    <nav className="league-jump" aria-label={t("leagues")}>
      {leagues.map((item) => {
        const body = (
          <>
            <span className="bar" />
            <strong>{item.name}</strong>
            <span className="level">{item.level}</span>
          </>
        );
        if (item.id === current) {
          return (
            <span key={item.id} className={`is-current league-${item.id}`} aria-current="true">
              {body}
            </span>
          );
        }
        return (
          <span key={item.id} className={`is-disabled league-${item.id}`} aria-disabled="true">
            {body}
          </span>
        );
      })}
    </nav>
  );
}
