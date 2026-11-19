import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";
import { BrandLogoWall } from "@/components/brand-logos";

// What the interviews cover, then who the interviewees have been recognized by.
export function OurWork() {
  const copy = useSiteCopy();

  return (
    <section className="bg-section">
      <div className="mx-auto max-w-[1400px] px-8 py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div {...reveal(0)}>
            <h2 className="heading-lg uppercase">Our Work</h2>
            <p className="mt-6 max-w-md text-lg leading-snug">{copy.workSubstack}</p>
          </div>
          <ul {...reveal(1)} className="space-y-8 lg:pt-2">
            {copy.workFocus.map((item) => (
              <li key={item._key} className="border-l-2 border-brand pl-6">
                <h3 className="text-2xl font-bold leading-tight">{item.title}</h3>
                <p className="mt-2 max-w-md text-base leading-snug">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <BrandLogoWall className="mt-20" />
      </div>
    </section>
  );
}
