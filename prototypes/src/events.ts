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
    start: 2026,
    directors: currentDirectors,
    advisors: 5,
    marketing: 5,
    logistics: 10,
    sponsorship: 10,
    tech: 4,
  },
  11: {
    start: 2025,
    directors: currentDirectors,
    advisors: 7,
    marketing: 6,
    logistics: 9,
    sponsorship: 5,
    tech: 5,
  },
  10: {
    start: 2024,
    directors: ["Lead", ...currentDirectors],
    advisors: 6,
    marketing: 5,
    logistics: 10,
    sponsorship: 4,
    tech: 6,
  },
  9: {
    start: 2023,
    directors,
    advisors: 5,
    marketing: 6,
    logistics: 10,
    sponsorship: 5,
    tech: 8,
  },
  8: {
    start: 2022,
    directors,
    advisors: 0,
    marketing: 5,
    logistics: 8,
    sponsorship: 5,
    tech: 3,
  },
  7: {
    start: 2021,
    directors: ["", "", "", ""],
    advisors: 0,
    marketing: 2,
    logistics: 12,
    sponsorship: 2,
    tech: 2,
  },
  6: {
    start: 2020,
    directors: webDirectors,
    advisors: 5,
    marketing: 3,
    logistics: 4,
    sponsorship: 8,
    tech: 6,
  },
  5: {
    start: 2019,
    directors: [...webDirectors, "Sponsorship"],
    advisors: 4,
    marketing: 1,
    logistics: 4,
    sponsorship: 3,
    tech: 5,
  },
  4: {
    start: 2018,
    directors: ["Lead", "", "Marketing", "Logistics", "Sponsorship"],
    advisors: 3,
    marketing: 1,
    logistics: 1,
    sponsorship: 4,
    tech: 1,
  },
  3: {
    start: 2017,
    directors: ["Lead", "", ""],
    advisors: 0,
    marketing: 2,
    logistics: 2,
    sponsorship: 2,
    tech: 0,
  },
  2: {
    start: 2016,
    directors: ["Lead"],
    advisors: 0,
    marketing: 2,
    logistics: 2,
    sponsorship: 0,
    tech: 1,
  },
  1: {
    start: 2015,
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

export const events = [
  {
    id: "hacks1",
    archive: "https://1.ugahacks.com/",
    year: 2015,
    name: "UGAHacks 1",
    mark: "byte1",
    team: 1,
    story:
      "Two roommates organized the first UGAHacks at the Lamar Dodd School of Art. Fewer than 100 hackers built 36 projects.",
  },
  {
    id: "hacks2",
    archive: "https://2.ugahacks.com/",
    year: 2016,
    name: "UGAHacks 2",
    mark: "byte2",
    team: 2,
    story:
      "UGAHacks moved downtown to Thinc Studios. Students worked on beanbags, attended workshops and submitted 24 projects.",
  },
  {
    id: "hacks3",
    archive: "https://3.ugahacks.com/",
    year: 2018,
    name: "UGAHacks 3",
    mark: "byte3",
    team: 3,
    story:
      "At Thinc Studios, 150 hackers worked around shared tables and submitted 26 projects.",
  },
  {
    id: "hacks4",
    archive: "https://4.ugahacks.com/",
    year: 2019,
    name: "UGAHacks 4",
    mark: "byte4",
    team: 4,
    story:
      "The hackathon returned to the Lamar Dodd School of Art, where 450 students built more than 50 projects.",
  },
  {
    id: "hacks5",
    recap: "https://5.ugahacks.com/docs/UGAHacks5_Event_Recap.pdf",
    archive: "https://5.ugahacks.com/",
    year: 2020,
    name: "UGAHacks 5",
    mark: "byte5",
    team: 5,
    story:
      "The Miller Learning Center became our new home. Our space theme brought 500 hackers and more than 70 projects to campus.",
  },
  {
    id: "hacks6",
    recap:
      "https://storage.googleapis.com/ugahacks-public/external/UGAHacks6-Recap-Packet.pdf",
    archive: "https://6.ugahacks.com/",
    year: 2021,
    name: "UGAHacks 6",
    mark: "byte6",
    team: 6,
    story:
      "Our first online hackathon brought together 411 participants for live workshops, fireside chats and project demos.",
  },
  {
    id: "hacks7",
    recap:
      "https://storage.googleapis.com/ugahacks-public/external/UGAHacks7-Recap-Packet.pdf",
    archive: "https://7.ugahacks.com/",
    year: 2022,
    name: "UGAHacks 7",
    mark: "byte7",
    team: 7,
    story:
      "Our first hybrid hackathon took its theme from 8-bit games. It brought 800 students together online and at the Miller Learning Center.",
  },
  {
    id: "make8",
    archive: "https://make8.ugahacks.com/",
    year: 2022,
    name: "Makeathon",
    mark: "byte-make",
    team: 8,
    story:
      "At our first Makeathon, 200 makers spent 24 hours designing software and 3D models around sustainability at the Driftmier Engineering Center.",
  },
  {
    id: "hacks8",
    recap: "https://9.ugahacks.com/UGAHacks9SponsorshipPacket.pdf#page=6",
    archive: "https://8.ugahacks.com/",
    year: 2023,
    name: "UGAHacks 8",
    mark: "byte8",
    team: 8,
    story:
      "More than 600 travelers joined our adventure weekend. Hackers at the Miller Learning Center submitted 126 projects.",
  },
  {
    id: "make2",
    archive: "https://2.ugamakes.com/",
    year: 2023,
    name: "Makeathon II",
    mark: "byte-make2",
    team: 9,
    story:
      "Makers used 3D printing and recycled materials to build projects about ocean conservation in 24 hours.",
  },
  {
    id: "hacks9",
    archive: "https://9.ugahacks.com/",
    year: 2024,
    name: "UGAHacks 9",
    mark: "byte9",
    team: 9,
    story:
      "Our superhero weekend at the Miller Learning Center included 48 hours of workshops and hacking. Students submitted 112 projects.",
  },
  {
    id: "make3",
    archive: "https://3.ugamakes.com/",
    year: 2024,
    name: "Makeathon III · Make Week",
    mark: "byte-make3",
    team: 10,
    story:
      "Students built craft stick bridges and watched one-pound robots compete. Other Make Week workshops covered Arduino, GitHub Pages and 3D printing at the UGA Makerspace.",
  },
  {
    id: "hacksx",
    archive: "https://x.ugahacks.com/",
    year: 2025,
    name: "UGAHacks X",
    mark: "bytex",
    team: 10,
    story:
      "We celebrated our tenth hackathon with rock and roll, 12 sponsors and 150 project submissions.",
  },
  {
    id: "hacks11",
    recap: "https://11.wrapped.ugahacks.com/",
    archive: "https://11.ugahacks.com/",
    year: 2026,
    name: "UGAHacks 11",
    mark: "byte11",
    team: 11,
    story:
      "More than 500 hackers from 16 schools spent a weekend at the Miller Learning Center. They built 151 projects for our magic-themed hackathon.",
  },
  {
    id: "cadathon",
    archive: "https://cadathon.ugahacks.com/",
    year: 2026,
    name: "CADathon",
    mark: "byte-cad",
    team: 12,
    story:
      "On October 24 and 25, teams of up to four took on engineering challenges at Driftmier Engineering Center. They had 36 hours to build 3D models with computer-aided design software.",
  },
  {
    id: "hacks12",
    year: 2027,
    name: "UGAHacks 12",
    mark: "byte12",
    team: 12,
    story:
      "UGAHacks 12 runs February 5 to 7, 2027 at Tate Student Center. Join us for 36 hours of hacking, workshops and demos.",
  },
] as const satisfies readonly {
  id: string;
  archive?: string;
  recap?: string;
  name: string;
  year: number;
  mark: string;
  team: keyof typeof teams;
  story: string;
}[];
export const academicYears = [
  ...new Set(events.map((event) => event.team)),
].map((team) => {
  const { start } = teams[team];
  return {
    team,
    start,
    label: start + "/" + String(start + 1).slice(-2),
    profiles: events.filter((event) => event.team === team),
  };
});

export function venue(theme: string) {
  return theme === "n" ? "Miller Learning Center" : "Tate Student Center";
}
