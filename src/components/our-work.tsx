import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";

function NameList({ label, names }: { label: string; names: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold tracking-wide uppercase">{label}</h3>
      <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-xl leading-snug">
        {names.map((name, i) => (
          <li key={i} className="whitespace-nowrap">
            {i > 0 && (
              <span aria-hidden="true" className="mr-2 text-brand">
                ·
              </span>
            )}
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OurWork() {
  const copy = useSiteCopy();

  return (
    <section className="bg-section">
      <div className="mx-auto max-w-[1400px] px-8 py-20">
        <h2 {...reveal()} className="heading-lg uppercase">
          Our Work
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div {...reveal(0)} className="space-y-8">
            <p className="max-w-md text-base leading-snug">{copy.workIntro}</p>
            <NameList label="Recognized by" names={copy.workRecognizedBy} />
            <NameList label="Across brands including" names={copy.workBrands} />
          </div>
          <div {...reveal(1)}>
            <p className="max-w-md text-base leading-snug">{copy.workSubstack}</p>
            <ul className="mt-6 space-y-6">
              {copy.workFocus.map((item) => (
                <li key={item._key}>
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
