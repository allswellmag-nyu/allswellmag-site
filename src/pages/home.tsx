import { LINKS } from "@/lib/links";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { PillButton, EventRow } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { QUERIES, sanityImg, useSanityQuery, type Interview } from "@/lib/sanity";
import { CardSkeletons, EmptyNote } from "@/components/content-state";
import { OurWork } from "@/components/our-work";

export default function Home() {
  const { data: interviews, error } = useSanityQuery<Interview[]>(QUERIES.latestInterviews);

  return (
    <div>
      <PageMeta
        title="All's Well — NYU's Beauty & Wellness Media and Networking Organization"
        description="All's Well is the first organization at NYU dedicated to the beauty and wellness industries, connecting students with the founders, executives, and experts shaping them."
        ogDescription="NYU's beauty and wellness media and networking organization."
      />
      {/* Hero: text beside the photo from lg. On phones the text wrapper dissolves so the
          heading sits on a screen-filling photo, with the rest just below it. */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="contents lg:flex lg:flex-col lg:justify-center lg:py-16 lg:pl-[6%] lg:pr-12">
          <h1
            {...reveal(0)}
            className="heading-xl z-10 col-start-1 row-start-1 mx-8 mb-10 max-w-[16ch] self-end uppercase text-white drop-shadow-md lg:m-0 lg:self-auto lg:text-foreground lg:drop-shadow-none"
          >
            NYU&apos;s beauty &amp; wellness media and networking organization
          </h1>
          <p {...reveal(1)} className="mx-8 mt-8 max-w-md text-xl leading-snug lg:mx-0 lg:mt-5">
            The first organization at NYU dedicated to the beauty and wellness industries.
          </p>
          <div {...reveal(2)} className="mx-8 mb-16 mt-8 flex flex-wrap gap-4 lg:m-0 lg:mt-8">
            <PillButton href="/get-involved">JOIN US</PillButton>
            <PillButton href="/interviews">OUR WORK</PillButton>
            <PillButton href={LINKS.instagram}>FOLLOW US @ALLSWELLMAG</PillButton>
          </div>
        </div>
        <div className="relative col-start-1 row-start-1 overflow-hidden max-lg:hero-fill lg:col-start-2 lg:min-h-[640px]">
          <PagePhoto
            slot="homeHero"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="hero-settle size-full"
          />
          <div className="hero-scrim lg:hidden" />
        </div>
      </section>

      {/* Intro */}
      <section {...reveal()} className="mx-auto max-w-[1000px] px-8 py-20 text-center">
        <p className="text-2xl leading-snug lg:text-3xl">
          The beauty and wellness industries are worth trillions combined. The talent trying to
          break into them is extraordinary. The access most students have to either? Almost none.
        </p>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-snug">
          All&apos;s Well brings you straight to the founders, executives, and experts shaping these
          industries right now, so you know how to stand out, avoid mistakes, and build something
          lasting.
        </p>
      </section>

      {/* About / Mission */}
      <section className="bg-section">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-8 py-20 text-center md:grid-cols-2">
          {[
            {
              title: "WE SAW A GAP. WE FILLED IT.",
              body: "NYU has nearly 30,000 undergraduate students and, until now, no organization dedicated to the beauty and wellness industries. That changes with All's Well.",
            },
            {
              title: "YOUR WAY IN.",
              body: "All's Well gives NYU students a real foothold in the beauty and wellness industries before they graduate, through interviews, events, and community.",
            },
          ].map((block, i) => (
            <div key={i} {...reveal(i)} className="flex flex-col items-center">
              <h2 className="max-w-[14ch] text-4xl font-bold tracking-tight">{block.title}</h2>
              <p className="mt-6 max-w-md text-base leading-snug">{block.body}</p>
              <Link
                to="/about"
                className="group mt-7 inline-flex items-center gap-3 text-base tracking-wide transition-opacity hover:opacity-70"
              >
                LEARN MORE{" "}
                <ArrowRight
                  className="size-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
                  strokeWidth={1.25}
                />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Latest interviews */}
      <section className="mx-auto max-w-[1400px] px-8 py-20">
        <h2 className="heading-lg uppercase">Latest Interviews</h2>
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {error ? (
            <EmptyNote>Interviews couldn't load. Please refresh the page.</EmptyNote>
          ) : !interviews ? (
            <CardSkeletons />
          ) : interviews.length === 0 ? (
            <EmptyNote>New interviews are coming soon.</EmptyNote>
          ) : (
            interviews.map((item, i) => (
              <article key={item._id} {...reveal(i)}>
                <div className="img-frame">
                  <img
                    decoding="async"
                    loading="lazy"
                    {...sanityImg(item.cover, 4 / 5)}
                    alt={item.cover.alt ?? ""}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <h3 className="mt-5 max-w-[18ch] text-xl font-bold leading-tight">{item.title}</h3>
                {item.author && <p className="mt-2 text-base">{item.author}</p>}
                <Link
                  to="/interviews"
                  className="link-underline mt-2 inline-block text-sm font-bold tracking-wide"
                >
                  READ MORE
                </Link>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Substack */}
      <section {...reveal()} className="mx-auto max-w-[1400px] px-8 pb-24">
        <h2 className="heading-lg uppercase">
          Stay in the loop. Subscribe to our <span className="italic">Substack</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-snug">
          Our interviews live on Substack. Follow along for career pathways from industry
          professionals and honest perspectives on what actually works.
        </p>
        <div className="mt-8">
          <PillButton href={LINKS.substack}>SUBSTACK</PillButton>
        </div>
      </section>

      <OurWork />

      {/* Upcoming events */}
      <section className="bg-section">
        <div className="mx-auto max-w-[1400px] px-8 py-20">
          <h2 className="heading-lg uppercase">Upcoming Events</h2>
          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3">
            {["15", "21", "26"].map((day, i) => (
              <div key={day} {...reveal(i)}>
                <EventRow month="JUNE" day={day} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
