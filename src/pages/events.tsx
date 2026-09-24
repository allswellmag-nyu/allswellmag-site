import { EventRow } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";

export default function Events() {
  return (
    <div>
      <PageMeta
        title="Events — All's Well"
        description="Upcoming All's Well events you can't miss, plus recaps of our past events."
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

      <section className="mx-auto max-w-[1400px] px-8 py-20">
        <h2 className="heading-lg uppercase">Upcoming events you can&apos;t miss</h2>
        <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} {...reveal(i % 2)}>
              <EventRow month="JUNE" day="15" />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-8 pb-24">
        <h2 className="heading-lg uppercase">The past event recap</h2>
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <article key={i} {...reveal(i)}>
              <h3 className="max-w-[12ch] text-4xl font-bold leading-[1.05] tracking-tight">
                Event Name: And Subtitle
              </h3>
              <p className="mt-4 text-base">Date</p>
              <button
                type="button"
                className="link-underline mt-1 cursor-pointer text-base font-bold"
              >
                See the recap
              </button>
              <div className="img-frame mt-6">
                <img
                  decoding="async"
                  loading="lazy"
                  src="/images/recap-1.jpg"
                  alt="Past event"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
