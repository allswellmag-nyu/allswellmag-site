import { LINKS } from "@/lib/links";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { PillButton } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";
import { CardSkeletons, EmptyNote } from "@/components/content-state";
import { COVER_FRAME, InterviewCard } from "@/components/interview-card";
import { useInterviews } from "@/lib/interviews";
import { BrandLogoWall } from "@/components/brand-logos";
import { InstagramFeed } from "@/components/instagram-feed";
import { NewsletterBand } from "@/components/newsletter-band";
import { Wordmark } from "@/components/wordmark";

function ArrowLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-3 text-base font-semibold tracking-wide transition-opacity hover:opacity-70"
    >
      {children}{" "}
      <ArrowRight
        className="size-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
        strokeWidth={1.25}
      />
    </Link>
  );
}

// Home, top to bottom: hero, who we are, who we've interviewed, latest interviews, Instagram,
// newsletter.
// Set here rather than in the Studio so the new wording shows before the Site Text headline
// field is updated (Studio → Site Text → Home → Headline).
const HEADING = "The beauty & wellness media and networking organization at NYU";

export default function Home() {
  const { data: interviews, error } = useInterviews();
  const latest = interviews?.slice(0, 3);
  const copy = useSiteCopy();
  // Split the lead after its last question so the answer ("Almost none.") can stand out.
  const split = copy.homeIntroLead.match(/^(.*\?)\s+([^?]+)$/s);
  const lead = split ? split[1] : copy.homeIntroLead;
  const punch = split?.[2];

  return (
    <div>
      <PageMeta
        title="All's Well — NYU's Beauty & Wellness Media and Networking Organization"
        description="All's Well is the first organization at NYU dedicated to the beauty and wellness industries, connecting students with the founders, executives, and experts shaping them."
        ogDescription="NYU's beauty and wellness media and networking organization."
      />
      {/* Hero: wordmark and text beside the photo from lg. On phones the text wrapper dissolves
          so the heading sits on a screen-filling photo (the header carries the wordmark there). */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="contents lg:flex lg:flex-col lg:items-center lg:justify-center lg:py-16 lg:px-12 lg:text-center">
          {/* From lg the whole text column is centered, with the wordmark over the headline. On
              phones the wrapper dissolves so the headline stays in the photo grid. */}
          <div className="contents lg:block">
            <p
              {...reveal(0)}
              className="mb-6 hidden text-center text-7xl leading-none lg:block xl:text-8xl"
            >
              <Wordmark />
            </p>
            <h1
              {...reveal(1)}
              className="z-10 col-start-1 row-start-1 mx-8 mb-10 max-w-[22ch] self-end display-caps text-3xl uppercase text-white drop-shadow-md lg:mx-auto lg:my-0 lg:max-w-[20ch] lg:self-auto lg:text-foreground lg:drop-shadow-none xl:text-[2.75rem]"
            >
              {HEADING}
            </h1>
            <div aria-hidden="true" className="mx-auto mt-8 hidden h-px w-16 bg-brand lg:block" />
          </div>
          <p {...reveal(2)} className="mx-8 mt-8 max-w-md text-xl leading-snug lg:mx-auto lg:mt-5">
            {copy.homeSubheading}
          </p>
          <div
            {...reveal(3)}
            className="mx-8 mb-4 mt-6 flex flex-wrap gap-4 lg:m-0 lg:mt-8 lg:justify-center"
          >
            <PillButton href={LINKS.newsletter}>SUBSCRIBE TO OUR NEWSLETTER</PillButton>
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

      {/* Who we are: the closing question sets up a short answer on its own line. */}
      <section {...reveal()} className="mx-auto max-w-[1000px] px-8 py-16 text-center lg:py-24">
        <p className="statement text-balance text-2xl sm:text-3xl lg:text-4xl">{lead}</p>
        {punch && (
          <p className="statement mt-4 text-2xl text-brand sm:text-3xl lg:text-4xl">{punch}</p>
        )}
        <div className="mx-auto mt-10 h-px w-16 bg-brand" />
        <p className="mx-auto mt-10 max-w-3xl text-balance text-xl leading-snug">
          {copy.homeIntroBody}
        </p>
        <div className="mt-10">
          <Link
            to="/about"
            className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full border-2 border-brand bg-background px-6 py-2.5 btn-animated text-base font-bold tracking-tight text-foreground sm:px-8 sm:py-3 sm:text-xl"
          >
            LEARN MORE ABOUT US
            <ArrowRight
              className="size-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 sm:size-6"
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </section>

      {/* Who we've interviewed: the honors and brands belong to the interviewees. */}
      <section className="bg-section">
        <div {...reveal()} className="mx-auto max-w-[1400px] px-8 py-20">
          <h2 className="heading-lg text-center uppercase">Who we&apos;ve interviewed</h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-lg leading-snug">
            We&apos;ve sat down with founders and professionals whose work has been recognized by
            leading publications, and who have built careers at some of the biggest names in beauty.
          </p>
          <BrandLogoWall className="mt-12" />
        </div>
      </section>

      {/* Latest interviews */}
      <section className="mx-auto max-w-[1400px] px-8 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="heading-lg uppercase">Latest Interviews</h2>
          <ArrowLink to="/interviews">SEE ALL INTERVIEWS</ArrowLink>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {error ? (
            <EmptyNote>Interviews couldn't load. Please refresh the page.</EmptyNote>
          ) : !latest ? (
            <CardSkeletons frame={COVER_FRAME} />
          ) : latest.length === 0 ? (
            <EmptyNote>New interviews are coming soon.</EmptyNote>
          ) : (
            latest.map((item, i) => (
              <div key={item.key} {...reveal(i)}>
                <InterviewCard interview={item} sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
            ))
          )}
        </div>
      </section>

      <div className="border-t border-border" />
      <InstagramFeed />

      <NewsletterBand />
    </div>
  );
}
