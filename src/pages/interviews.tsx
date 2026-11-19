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
      {/* Title and button float over a wide banner from lg. On narrower screens the banner keeps
          its wide shape (the photo is too small to fill a phone) and the title sits below it. */}
      <section className="relative">
        <div className="relative overflow-hidden">
          <PagePhoto
            slot="interviewsHero"
            sizes="100vw"
            className="hero-settle h-60 w-full sm:h-72 lg:h-[380px]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-white/25 to-transparent max-lg:hidden" />
        </div>
        <div className="flex flex-col items-center px-8 pb-14 pt-10 text-center lg:absolute lg:inset-0 lg:items-start lg:justify-center lg:gap-8 lg:px-[6%] lg:pb-0 lg:pt-0 lg:text-left">
          <h1
            {...reveal(1)}
            className="max-w-[16ch] text-4xl display-caps uppercase lg:max-w-[14ch] lg:text-5xl"
          >
            Read all our interviews on Substack
          </h1>
          <div {...reveal(2)} className="mt-8 shrink-0 lg:mt-0">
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
