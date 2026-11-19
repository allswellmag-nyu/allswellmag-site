import { QUERIES, sanityImg, useSanityQuery, type EBoardMember } from "@/lib/sanity";

// The leadership team as the site shows it: the Studio's e-board members, adjusted below. Used by
// the Leadership page and site search.

// Headshots bundled in public/photos, matched by first name. They take the place of the photo in
// the Studio; delete a file here to show the Studio photo again.
const HEADSHOTS = new Set([
  "adriana",
  "allyson",
  "barbara",
  "elise",
  "ella",
  "emily",
  "eva",
  "isabelle",
  "jessica",
  "maura",
  "olivia",
  "phillip",
  "sophia",
  "veronica",
]);

// No longer on the board. Better: switch them off in the Studio (Active), then remove them here.
const HIDDEN = new Set(["kythe", "angie"]);

// The order the Leadership page shows members in, by first name. Anyone not listed goes last, in
// the Studio's order.
const ORDER = [
  "veronica",
  "phillip",
  "emily",
  "sophia",
  "barbara",
  "elise",
  "jessica",
  "ella",
  "adriana",
  "eva",
  "allyson",
  "maura",
  "olivia",
  "isabelle",
];

// Members not yet in the Studio. Once a member is added in the Studio, the entry here is skipped
// (matched by first name) and can be deleted.
const EXTRA: EBoardMember[] = [
  {
    _id: "extra-ella-tobin",
    name: "Ella Tobin",
    position: "Associate Director of Editorial",
    email: "ert4441@nyu.edu",
    bio: "",
    photo: {} as EBoardMember["photo"],
  },
];

function withExtras(members: EBoardMember[]) {
  const names = new Set(members.map((m) => firstName(m.name)));
  return [...members, ...EXTRA.filter((extra) => !names.has(firstName(extra.name)))];
}

// Bios by first name, in the Studio's format: year and school, what they study, then class year.
// These replace the Studio's bios (many are still copies of one placeholder). Once the Studio's
// bios are correct, delete the entries here.
const BIOS: Record<string, string> = {
  phillip:
    "Student at NYU studying Psychology\nMinors in Business Studies + Fashion Studies\nNew York University '28",
  emily: "Junior at NYU studying Media, Culture, and Communication\nNew York University '28",
  sophia:
    "Sophomore at Stern studying Business, concentrating in Marketing\nNew York University '29",
  barbara: "Sophomore at Stern studying Marketing & Finance\nNew York University '29",
  elise: "Sophomore at Steinhardt studying Fine and Studio Arts\nNew York University '29",
  jessica: "Sophomore at Stern studying Finance & Real Estate\nNew York University '29",
  ella: "Sophomore at NYU double majoring in Politics + Cinema Studies\nNew York University '29",
  adriana:
    "Sophomore at Stern studying Business, concentrating in Data Science + Marketing\nNew York University '29",
  eva: "Sophomore at NYU studying Computer Science\nMinors in Business Studies + Math\nNew York University '29",
  allyson: "Senior at NYU studying Integrated Design & Media\nNew York University '27",
  maura: "Graduate student at SPS studying Publishing\nNew York University MA '26",
  olivia: "Student at NYU studying Studio Art + Communications",
  isabelle:
    "Student at NYU studying Media, Culture, and Communication\nJournalism | Sports Management",
};

const withBio = (m: EBoardMember): EBoardMember => {
  const bio = BIOS[firstName(m.name)];
  return bio ? { ...m, bio } : m;
};

// Placeholder bios left in the Studio ("… (test entry, delete me)") are dropped. Clearing them in
// the Studio is the real fix.
const PLACEHOLDER = /test entry|delete me/i;
function withoutPlaceholders(m: EBoardMember): EBoardMember {
  if (!m.bio || !PLACEHOLDER.test(m.bio)) return m;
  const { bio: _placeholder, ...rest } = m;
  return rest;
}

function rank(m: EBoardMember) {
  const at = ORDER.indexOf(firstName(m.name));
  return at === -1 ? ORDER.length : at;
}

// Array.prototype.sort is stable, so members not in ORDER keep the Studio's order.
const inOrder = (members: EBoardMember[]) => [...members].sort((a, b) => rank(a) - rank(b));

const firstName = (name: string) =>
  (name.trim().split(/\s+/)[0] ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function headshot(m: EBoardMember) {
  const first = firstName(m.name);
  return HEADSHOTS.has(first)
    ? { src: `/photos/${first}.jpg`, width: 800, height: 800 }
    : sanityImg(m.photo, 4 / 5);
}

export function useLeadership() {
  const { data, error } = useSanityQuery<EBoardMember[]>(QUERIES.eboard);
  const members =
    data &&
    inOrder(withExtras(data.filter((m) => !HIDDEN.has(firstName(m.name))))).map((m) =>
      withoutPlaceholders(withBio(m)),
    );
  return { data: members, error };
}
