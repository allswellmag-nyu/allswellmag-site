import { reveal } from "@/lib/reveal";

const RECOGNIZED_BY = [
  "Vogue Business",
  "Forbes 30 Under 30",
  "Time",
  "The Wall Street Journal",
  "Cosmopolitan",
];

const BRANDS = [
  "L'Oréal Groupe",
  "Tarte Cosmetics",
  "Fazit Beauty",
  "e.l.f. Beauty",
  "ELLE Magazine",
  "and more",
];

const FOCUS = [
  {
    title: "Career pathways",
    body: "How industry professionals broke in, built their careers, and what they wish they'd known.",
  },
  {
    title: "Product and treatment efficacy",
    body: "Honest, informed perspectives on what actually works.",
  },
];

function NameList({ label, names }: { label: string; names: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold tracking-wide uppercase">{label}</h3>
      <p className="mt-3 text-xl leading-snug">
        {names.map((name, i) => (
          <span key={name}>
            {i > 0 && <span className="mx-2 text-brand">·</span>}
            <span className="whitespace-nowrap">{name}</span>
          </span>
        ))}
      </p>
    </div>
  );
}

export function OurWork() {
  return (
    <section className="bg-section">
      <div className="mx-auto max-w-[1400px] px-8 py-20">
        <h2 {...reveal()} className="heading-lg uppercase">
          Our Work
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div {...reveal(0)} className="space-y-8">
            <p className="max-w-md text-base leading-snug">
              We&apos;ve interviewed founders and professionals recognized by:
            </p>
            <NameList label="Recognized by" names={RECOGNIZED_BY} />
            <NameList label="Across brands including" names={BRANDS} />
          </div>
          <div {...reveal(1)}>
            <p className="max-w-md text-base leading-snug">
              Our interviews live on Substack and cover the two things readers come back for:
            </p>
            <ul className="mt-6 space-y-6">
              {FOCUS.map((item) => (
                <li key={item.title}>
                  <h3 className="text-2xl font-bold leading-tight">{item.title}</h3>
                  <p className="mt-2 max-w-md text-base leading-snug">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
