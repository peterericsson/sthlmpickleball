export type Organizer = {
  id: string;
  name: string;
  photo: string;
};

/** Foto: docs/images/peter-ericsson.jpg */
export const organizers: Organizer[] = [
  {
    id: "peter-ericsson",
    name: "Peter Ericsson",
    photo: "/peter-ericsson.jpg",
  },
];

export const headOrganizerId = "peter-ericsson";

export function organizerById(id: string | undefined) {
  return organizers.find((person) => person.id === id);
}
