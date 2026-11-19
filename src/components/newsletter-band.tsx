import { LINKS } from "@/lib/links";
import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";
import { PillButton } from "@/components/ui-bits";

// The "Stay in the loop" band at the bottom of most pages, linking to the Substack signup.
export function NewsletterBand() {
  const copy = useSiteCopy();

  return (
    <section className="bg-section">
      <div
        {...reveal()}
        className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-8 py-20 lg:flex-row lg:items-center lg:justify-between"
      >
        <div>
          <h2 className="heading-lg uppercase">Stay in the loop</h2>
          <p className="mt-5 max-w-xl text-base leading-snug">{copy.homeSubstack}</p>
        </div>
        <PillButton href={LINKS.newsletter} className="shrink-0">
          SUBSCRIBE TO OUR NEWSLETTER
        </PillButton>
      </div>
    </section>
  );
}
