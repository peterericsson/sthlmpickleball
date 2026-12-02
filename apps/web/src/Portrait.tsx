import { useState } from "react";
import type { Organizer } from "./people";
import { publicUrl } from "./publicUrl";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function Portrait({ person }: { person: Organizer }) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <span className="portrait portrait-fallback" aria-hidden="true">
        {initials(person.name)}
      </span>
    );
  }

  return (
    <img
      className="portrait"
      src={publicUrl(person.photo)}
      alt=""
      width={88}
      height={88}
      onError={() => setMissing(true)}
    />
  );
}
