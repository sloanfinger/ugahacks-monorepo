// The original rosters supply group sizes and titles. Names and portraits are fictional.
const currentDirectors = [
  "Lead",
  "Marketing",
  "Logistics + CE",
  "Logistics + CE",
  "Sponsorship",
  "Tech",
];
const directors = ["Lead", "Marketing", "Logistics", "Sponsorship", "Tech"];
const webDirectors = [
  "Lead",
  "Finance",
  "Logistics",
  "Marketing",
  "Sponsorship",
  "Web",
];
const teams = {
  12: {
    directors: currentDirectors,
    advisors: 5,
    marketing: 5,
    logistics: 10,
    sponsorship: 10,
    tech: 4,
  },
  11: {
    directors: currentDirectors,
    advisors: 7,
    marketing: 6,
    logistics: 9,
    sponsorship: 5,
    tech: 5,
  },
  10: {
    directors: ["Lead", ...currentDirectors],
    advisors: 6,
    marketing: 5,
    logistics: 10,
    sponsorship: 4,
    tech: 6,
  },
  9: {
    directors,
    advisors: 5,
    marketing: 6,
    logistics: 10,
    sponsorship: 5,
    tech: 8,
  },
  8: {
    directors,
    advisors: 0,
    marketing: 5,
    logistics: 8,
    sponsorship: 5,
    tech: 3,
  },
  7: {
    directors: ["", "", "", ""],
    advisors: 0,
    marketing: 2,
    logistics: 12,
    sponsorship: 2,
    tech: 2,
  },
  6: {
    directors: webDirectors,
    advisors: 5,
    marketing: 3,
    logistics: 4,
    sponsorship: 8,
    tech: 6,
  },
  5: {
    directors: [...webDirectors, "Sponsorship"],
    advisors: 4,
    marketing: 1,
    logistics: 4,
    sponsorship: 3,
    tech: 5,
  },
  4: {
    directors: ["Lead", "", "Marketing", "Logistics", "Sponsorship"],
    advisors: 3,
    marketing: 1,
    logistics: 1,
    sponsorship: 4,
    tech: 1,
  },
  3: {
    directors: ["Lead", "", ""],
    advisors: 0,
    marketing: 2,
    logistics: 2,
    sponsorship: 2,
    tech: 0,
  },
  2: {
    directors: ["Lead"],
    advisors: 0,
    marketing: 2,
    logistics: 2,
    sponsorship: 0,
    tech: 1,
  },
  1: {
    directors: ["Lead"],
    advisors: 0,
    marketing: 1,
    logistics: 1,
    sponsorship: 0,
    tech: 1,
  },
};
const first =
  "Sam Kit Leo Jules Mina Theo Ada Nina Finn Maya Izzy Ravi Eli Rose Remy Nia Max Ben Mia Jordan Kai Blake Noor Amari Leila Skye Robin Ari June Owen Dev Sol Sasha Lee Frankie Sage Jamie Rowan Luz Milo Juno".split(
    " ",
  );
const last =
  "Lane Rose Brook Dale Yu Kim Osei Cruz Grey Rao Park Stone Shah Bell Miller Fox Lin Cole Ahmed Chen Ortiz Brooks Woods Patel Avery Lee Young Reed Tran Diaz Ali Hall Khan Rivers Baker Ellis Clark Quinn Flores Holt Oak".split(
    " ",
  );
export function roster(number: keyof typeof teams) {
  const team = teams[number];
  const groups = [
    { name: "Directors", size: team.directors.length },
    { name: "Advisors", size: team.advisors },
    { name: "Marketing", size: team.marketing },
    {
      name: number >= 10 ? "Logistics + CE" : "Logistics",
      size: team.logistics,
    },
    { name: "Sponsorship", size: team.sponsorship },
    { name: number >= 4 && number <= 6 ? "Web" : "Tech", size: team.tech },
  ];
  let offset = 0;
  return groups
    .filter((group) => group.size > 0)
    .map((group) => {
      const members = Array.from({ length: group.size }, (_, i) => {
        const id = offset++;
        const seed = (id + number - 12 + first.length) % first.length;
        const name = first[seed] + " " + last[seed];
        const director = team.directors[id];
        let role = director ? director + " director" : "";
        if (number === 5 && director === "Sponsorship")
          role = "Sponsorship co-director";
        if (
          number === 6 &&
          ["Marketing", "Web", "Sponsorship"].includes(group.name) &&
          i < 2
        )
          role = "Advisor";
        return { name, role, seed };
      });
      return { name: group.name, members };
    });
}

// A fall Makeathon and the following hackathon share an organizing team.
export const events = [
  {
    id: "hacks1",
    year: 2015,
    name: "UGAHacks 1",
    label: "Hacks 1",
    mark: "byte1",
    team: 1,
    title: "The first sleepover",
    story:
      "Two roommates organized the first UGAHacks at the Lamar Dodd School of Art. Fewer than 100 hackers built 36 projects.",
  },
  {
    id: "hacks2",
    year: 2016,
    name: "UGAHacks 2",
    label: "Hacks 2",
    mark: "byte2",
    team: 2,
    title: "A move downtown",
    story:
      "UGAHacks moved downtown to Thinc Studios. Students worked on beanbags, attended workshops and submitted 24 projects.",
  },
  {
    id: "hacks3",
    year: 2018,
    name: "UGAHacks 3",
    label: "Hacks 3",
    mark: "byte3",
    team: 3,
    title: "Back at Thinc Studios",
    story:
      "At Thinc Studios, 150 hackers worked around shared tables and submitted 26 projects.",
  },
  {
    id: "hacks4",
    year: 2019,
    name: "UGAHacks 4",
    label: "Hacks 4",
    mark: "byte4",
    team: 4,
    title: "A return to Lamar Dodd",
    story:
      "The hackathon returned to the Lamar Dodd School of Art, where 450 students built more than 50 projects.",
  },
  {
    id: "hacks5",
    year: 2020,
    name: "UGAHacks 5",
    label: "Hacks 5",
    mark: "byte5",
    team: 5,
    title: "Byte in space",
    story:
      "The Miller Learning Center became our new home. Our space theme brought 500 hackers and more than 70 projects to campus.",
  },
  {
    id: "hacks6",
    year: 2021,
    name: "UGAHacks 6",
    label: "Hacks 6",
    mark: "byte6",
    team: 6,
    title: "Our first virtual weekend",
    story:
      "Our first online hackathon brought together 411 participants for live workshops, fireside chats and project demos.",
  },
  {
    id: "hacks7",
    year: 2022,
    name: "UGAHacks 7",
    label: "Hacks 7",
    mark: "byte7",
    team: 7,
    title: "Byte goes 8-bit",
    story:
      "Our first hybrid hackathon brought 800 students together online and at the Miller Learning Center.",
  },
  {
    id: "make8",
    year: 2022,
    name: "Makeathon",
    label: "Make I",
    mark: "byte-make",
    team: 8,
    title: "Designing for sustainability",
    story:
      "At our first Makeathon, 200 makers spent 24 hours designing software and 3D models around sustainability at the Driftmier Engineering Center.",
  },
  {
    id: "hacks8",
    year: 2023,
    name: "UGAHacks 8",
    label: "Hacks 8",
    mark: "byte8",
    team: 8,
    title: "A weekend of travel",
    story:
      "More than 600 travelers joined our adventure weekend. Hackers at the Miller Learning Center submitted 126 projects.",
  },
  {
    id: "make2",
    year: 2023,
    name: "Makeathon II",
    label: "Make II",
    mark: "byte-make2",
    team: 9,
    title: "Ocean conservation",
    story:
      "Makers used 3D printing and recycled materials to build projects about ocean conservation in 24 hours.",
  },
  {
    id: "hacks9",
    year: 2024,
    name: "UGAHacks 9",
    label: "Hacks 9",
    mark: "byte9",
    team: 9,
    title: "A superhero weekend",
    story:
      "Students submitted 112 projects after 48 hours of workshops and hacking at the Miller Learning Center.",
  },
  {
    id: "hacksx",
    year: 2025,
    name: "UGAHacks X",
    label: "Hacks X",
    mark: "bytex",
    team: 10,
    title: "Ten years of UGAHacks",
    story:
      "We celebrated our tenth hackathon with rock and roll, 12 sponsors and 150 project submissions.",
  },
  {
    id: "hacks11",
    year: 2026,
    name: "UGAHacks 11",
    label: "Hacks 11",
    mark: "byte11",
    team: 11,
    title: "A weekend of magic",
    story:
      "More than 500 hackers from 16 schools built 151 projects at the Miller Learning Center.",
  },
  {
    id: "hacks12",
    year: 2027,
    name: "UGAHacks 12",
    label: "Hacks 12",
    mark: "byte12",
    team: 12,
    title: "Join us in Athens",
    story:
      "UGAHacks 12 runs February 5 to 7, 2027 at Tate Student Center. Join us for 36 hours of hacking, workshops and demos.",
  },
] as const satisfies readonly {
  id: string;
  name: string;
  label: string;
  year: number;
  mark: string;
  team: keyof typeof teams;
  title: string;
  story: string;
}[];
export type EventId = (typeof events)[number]["id"];
