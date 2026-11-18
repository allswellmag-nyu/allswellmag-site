import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { NewsletterBand } from "@/components/newsletter-band";
import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";

// Figures quoted in the About text, pulled out so they read at a glance.
const STATS = [
  { value: "$6.8T", label: "Global wellness industry" },
  { value: "$625B", label: "Global beauty industry" },
  { value: "~30,000", label: "NYU undergraduates" },
  { value: "2026", label: "All's Well founded" },
];

const PILLARS = [
  {
    title: "Interviews",
    body: "Conversations with founders, executives, and experts, published on our Substack.",
    to: "/interviews",
  },
  {
    title: "Events",
    body: "Panels, workshops, and meetups that put students in the room with the industry.",
    to: "/events",
  },
  {
    title: "Community",
    body: "A network of NYU students building careers in beauty and wellness together.",
    to: "/get-involved",
  },
];

export default function About() {
  const copy = useSiteCopy();

  return (
    <div>
      <PageMeta
        title="About — All's Well"
        description="NYU has nearly 30,000 undergraduates and, until All's Well, no organization for the beauty and wellness industries. Learn our story and mission."
        ogDescription="Our story and mission at All's Well."
      />
      <section className="relative overflow-hidden">
        <PagePhoto
          slot="aboutHero"
          sizes="100vw"
          className="hero-settle w-full max-lg:hero-fill lg:h-[620px]"
        />
        <div className="hero-scrim" />
        <h1
          {...reveal(1)}
          className="absolute bottom-10 left-0 w-full px-8 text-center text-5xl font-bold uppercase tracking-tight text-white drop-shadow-md lg:text-7xl lg:bottom-[20%]"
        >
          Welcome to{" "}
          <span className="font-display italic capitalize tracking-[-0.05em] text-brand">
            All&apos;s Well
          </span>
        </h1>
      </section>

      {/* Our story: heading on the left, the story reading down the right. */}
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-8 py-24 lg:grid-cols-12 lg:gap-16">
        <div {...reveal(0)} className="lg:col-span-5">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Our story
          </p>
          <h2 className="mt-4 text-4xl font-bold uppercase leading-[1.05] tracking-tight lg:text-5xl">
            {copy.aboutHeading}
          </h2>
        </div>
        <div {...reveal(1)} className="space-y-5 text-lg leading-relaxed lg:col-span-7">
          {copy.aboutBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <p className="border-l-2 border-brand py-2 pl-6 font-display text-3xl italic leading-snug tracking-tight lg:text-4xl">
            {copy.aboutHighlight}
          </p>
          {copy.aboutClosing.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* The numbers behind it */}
      <section className="bg-section">
        <dl className="mx-auto grid max-w-[1200px] grid-cols-2 gap-10 px-8 py-16 text-center lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div key={stat.label} {...reveal(i)}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-5xl italic leading-none tracking-tight text-brand lg:text-6xl">
                {stat.value}
              </dd>
              <dd className="mt-3 text-sm font-bold uppercase tracking-wide">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Mission: photo beside the text from lg. */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="overflow-hidden">
          <PagePhoto
            slot="eboardGroup"
            sizes="(min-width: 1024px) 50vw, 100vw"
            lazy
            className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[560px]"
          />
        </div>
        <div {...reveal()} className="flex flex-col justify-center px-8 py-20 lg:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Our mission
          </p>
          <h2 className="mt-4 text-4xl font-bold uppercase leading-[1.05] tracking-tight lg:text-5xl">
            {copy.missionHeading}
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed">
            {copy.missionBody.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="mx-auto max-w-[1200px] px-8 py-24">
        <h2 {...reveal()} className="heading-lg uppercase">
          What we do
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <div key={pillar.title} {...reveal(i)} className="border-t-2 border-brand pt-6">
              <h3 className="text-2xl font-bold uppercase tracking-tight">{pillar.title}</h3>
              <p className="mt-3 text-base leading-snug">{pillar.body}</p>
              <Link
                to={pillar.to}
                className="group mt-5 inline-flex items-center gap-3 text-sm font-bold tracking-wide transition-opacity hover:opacity-70"
              >
                LEARN MORE
                <ArrowRight
                  className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <NewsletterBand />
    </div>
  );
}
