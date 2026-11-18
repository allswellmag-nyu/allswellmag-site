import { PillButton } from "@/components/ui-bits";
import { LINKS } from "@/lib/links";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";

export default function Events() {
  return (
    <div>
      <PageMeta
        title="Events — All's Well"
        description="All's Well events are coming soon. Follow @allswellmag or subscribe to our newsletter to hear first."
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
          className="absolute bottom-10 left-0 w-full px-8 text-4xl font-bold uppercase tracking-tight text-white drop-shadow-md lg:px-[5%] lg:text-6xl lg:bottom-[22%]"
        >
          What is happening at{" "}
          <span className="font-display italic capitalize tracking-[-0.05em] text-brand">
            All&apos;s Well
          </span>
        </h1>
      </section>

      {/* No events are scheduled yet. When there are, list them here. */}
      <section className="bg-section">
        <div {...reveal()} className="mx-auto max-w-[900px] px-8 py-24 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Events
          </p>
          <h2 className="heading-lg mt-4 uppercase">Coming soon</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-snug">
            We&apos;re planning our next events now. Follow us on Instagram or subscribe to our
            newsletter to be the first to hear when they&apos;re announced.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <PillButton href={LINKS.instagram}>FOLLOW @ALLSWELLMAG</PillButton>
            <PillButton href={LINKS.newsletter}>SUBSCRIBE TO OUR NEWSLETTER</PillButton>
          </div>
        </div>
      </section>
    </div>
  );
}
