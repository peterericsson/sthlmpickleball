import { useI18n, type MessageKey } from "./i18n";
import { Portrait } from "./Portrait";
import type { Organizer } from "./people";

const bios: Record<string, MessageKey> = {
  "peter-ericsson": "peterBio",
};

export function OrganizerCard({ person, role }: { person: Organizer; role: string }) {
  const { t } = useI18n();
  const bio = bios[person.id];

  return (
    <article className="organizer">
      <Portrait person={person} />
      <div>
        <p className="kicker">{role}</p>
        <h3>{person.name}</h3>
        {bio && <p>{t(bio)}</p>}
      </div>
    </article>
  );
}
