import { LINKS } from "@/lib/links";
import { OutlineButton } from "@/components/ui-bits";
import { NewsletterBand } from "@/components/newsletter-band";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { useInterviews } from "@/lib/interviews";
import { CardSkeletons, EmptyNote } from "@/components/content-state";
import { COVER_FRAME, InterviewCard } from "@/components/interview-card";
import { OurWork } from "@/components/our-work";

export default function Interviews() {
  const { data: interviews, error } = useInterviews();

  return (
    <div>
      <PageMeta
        title="Interviews — All's Well"
        description="Read all of our beauty and wellness interviews on the All's Well Substack."
        ogDescription="Read all of our interviews on the All's Well Substack."
      />
      {/* Title and button float over a wide banner from lg. On phones the photo fills the
          screen with the title on it, and the button sits just below. */}
      <section className="relative grid">
        <div className="relative col-start-1 row-start-1 overflow-hidden">
          <PagePhoto
            slot="interviewsHero"
            sizes="100vw"
            className="hero-settle w-full max-lg:hero-fill lg:h-[380px]"
          />
          <div className="hero-scrim lg:hidden" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-white/25 to-transparent max-lg:hidden" />
        </div>
        <div className="contents lg:absolute lg:inset-0 lg:flex lg:flex-col lg:items-start lg:justify-center lg:gap-8 lg:px-[6%]">
          <h1
            {...reveal(1)}
            className="z-10 col-start-1 row-start-1 mx-8 mb-10 max-w-[14ch] self-end text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white drop-shadow-md lg:m-0 lg:self-auto lg:text-5xl lg:text-foreground lg:drop-shadow-none"
          >
            Read all our interviews on Substack
          </h1>
          <div {...reveal(2)} className="mx-8 mt-10 shrink-0 justify-self-center lg:m-0">
            <OutlineButton href={LINKS.substack}>SUBSTACK</OutlineButton>
          </div>
        </div>
      </section>

      <OurWork />

      {/* A Substack-style feed: the newest interview is featured full width, the rest follow
          in a grid of 1, 2, then 3 columns. */}
      <section className="mx-auto max-w-[1400px] px-8 py-20">
        <h2 className="sr-only">All interviews</h2>
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {error ? (
            <EmptyNote>Interviews couldn't load. Please refresh the page.</EmptyNote>
          ) : !interviews ? (
            <CardSkeletons count={6} frame={COVER_FRAME} />
          ) : interviews.length === 0 ? (
            <EmptyNote>New interviews are coming soon.</EmptyNote>
          ) : (
            interviews.map((item, i) =>
              i === 0 ? (
                <div key={item.key} {...reveal()} className="col-span-full border-b pb-14">
                  <InterviewCard
                    interview={item}
                    featured
                    sizes="(min-width: 1024px) 800px, 100vw"
                  />
                </div>
              ) : (
                <div key={item.key} {...reveal((i - 1) % 3)}>
                  <InterviewCard
                    interview={item}
                    sizes="(min-width: 1280px) 420px, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
              ),
            )
          )}
        </div>
      </section>

      <NewsletterBand />
    </div>
  );
}
