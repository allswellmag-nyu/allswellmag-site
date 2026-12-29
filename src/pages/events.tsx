import { PillButton } from "@/components/ui-bits";
import { LINKS } from "@/lib/links";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { Wordmark } from "@/components/wordmark";

function HolidayPartyRecap() {
  return (
    <section className="mx-auto max-w-[1200px] px-8 py-20 max-lg:px-5 max-lg:py-12">
      <div {...reveal()} className="text-center">
        <p className="text-base font-bold uppercase tracking-[0.2em] text-foreground lg:text-lg">
          December 2026
        </p>
        <h2 className="mt-4 text-4xl display-caps uppercase max-lg:mt-3 max-lg:text-[2rem] max-lg:leading-tight lg:text-5xl">
          All&apos;s Well Holiday Party
        </h2>
      </div>
      {/* A looping slideshow of 15 photos; visitors who prefer reduced motion get one still. */}
      <picture>
        <source
          media="(prefers-reduced-motion: reduce)"
          srcSet="/images/holiday-party-2026-recap-still.jpg"
        />
        <img
          src="/images/holiday-party-2026-recap.webp"
          alt="Photos from the All's Well Holiday Party: guests posing by the Christmas tree, chatting over holiday treats and trying beauty products"
          width={1600}
          height={900}
          decoding="async"
          className="mt-10 h-auto w-full shadow-lg max-lg:mt-8"
        />
      </picture>
    </section>
  );
}

function MoreToCome() {
  return (
    <section className="bg-section">
      <div {...reveal()} className="mx-auto max-w-[900px] px-8 py-24 text-center">
        <h2 className="heading-lg uppercase">More to come</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-snug">
          Subscribe to our newsletter to be the first to hear about our next events.
        </p>
        <div className="mt-10">
          <PillButton href={LINKS.newsletter}>SUBSCRIBE TO OUR NEWSLETTER</PillButton>
        </div>
      </div>
    </section>
  );
}

export default function Events() {
  return (
    <div>
      <PageMeta
        title="Events — All's Well"
        description="Photos from the All's Well Holiday Party, December 2026, with more events to come. Subscribe to our newsletter to hear first."
        ogDescription="What is happening at All's Well."
      />
      <section className="relative overflow-hidden">
        <PagePhoto
          slot="eventsHero"
          sizes="100vw"
          className="hero-settle w-full max-lg:hero-fill lg:h-[520px]"
        />
        <div className="hero-scrim" />
        <h1
          {...reveal(1)}
          className="absolute bottom-10 left-0 w-full px-8 text-4xl display-caps uppercase text-white drop-shadow-md lg:px-[5%] lg:text-6xl lg:bottom-[22%]"
        >
          What is happening at <Wordmark />
        </h1>
      </section>

      <HolidayPartyRecap />
      <MoreToCome />
    </div>
  );
}
