import { LINKS } from "@/lib/links";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { PillButton, EventRow } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { QUERIES, sanityImg, useSanityQuery, type Interview } from "@/lib/sanity";
import { CardSkeletons, EmptyNote } from "@/components/content-state";

export default function Home() {
  const { data: interviews, error } = useSanityQuery<Interview[]>(QUERIES.latestInterviews);

  return (
    <div>
      <PageMeta
        title="All's Well — A Beauty and Wellness Interview Magazine"
        description="All's Well is a beauty and wellness interview magazine connecting students with industry professionals."
        ogDescription="Connecting students with beauty and wellness industry professionals."
      />
      {/* Hero: text beside the photo from lg. On phones the text wrapper dissolves so the
          heading sits on a screen-filling photo, with the rest just below it. */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="contents lg:flex lg:flex-col lg:justify-center lg:py-16 lg:pl-[6%] lg:pr-12">
          <h1
            {...reveal(0)}
            className="heading-xl z-10 col-start-1 row-start-1 mx-8 mb-10 max-w-[16ch] self-end uppercase text-white drop-shadow-md lg:m-0 lg:self-auto lg:text-foreground lg:drop-shadow-none"
          >
            A beauty and wellness interview magazine
          </h1>
          <p {...reveal(1)} className="mx-8 mt-8 max-w-md text-xl leading-snug lg:mx-0 lg:mt-5">
            Connecting students with industry professionals
          </p>
          <div {...reveal(2)} className="mx-8 mb-16 mt-8 lg:m-0 lg:mt-8">
            <PillButton href="/get-involved">GET INVOLVED</PillButton>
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

      {/* Mission / What we do */}
      <section className="bg-section">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-8 py-20 text-center md:grid-cols-2">
          {[
            { title: "OUR MISSION", to: "/about" },
            { title: "WHAT WE DO", to: "/about" },
          ].map((block, i) => (
            <div key={i} {...reveal(i)} className="flex flex-col items-center">
              <h2 className="text-4xl font-bold tracking-tight">{block.title}</h2>
              <p className="mt-6 max-w-md text-base leading-snug">
                Insert short mission statement. Connecting students with industry professionals.
                Insert short mission statement. Connecting students with industry professionals.
              </p>
              <Link
                to={block.to}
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
          Small catching description of the All&apos;s Well Substack. Example: &ldquo;Follow our
          Substack to get our latest interviews, updates, and more&rdquo;
        </p>
        <div className="mt-8">
          <PillButton href={LINKS.substack}>SUBSTACK</PillButton>
        </div>
      </section>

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
