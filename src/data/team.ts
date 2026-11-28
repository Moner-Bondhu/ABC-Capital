// The people at the firm. Empty until real bios and photos are supplied.
// While this list is empty, the Team page, the nav link and the bylines stay hidden.
//
// Example entry:
// {
//   slug: "jane-doe",
//   name: "Jane Doe",
//   role: "Partner",
//   sectors: ["health-tech", "life-care"],
//   photo: "/team/jane-doe.jpg", // put the file in /public/team
//   bio: "Ran product at … before joining in 2019. Board member at …",
//   links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/…" }],
// }

export type Person = {
  slug: string;
  name: string;
  role: string;
  sectors: string[];
  photo?: string;
  bio: string;
  links: { label: string; href: string }[];
};

export const team: Person[] = [];

export function getPerson(slug: string) {
  return team.find((p) => p.slug === slug);
}
