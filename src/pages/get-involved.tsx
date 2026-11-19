import { LINKS, mailto } from "@/lib/links";
import { PillButton } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { NewsletterBand } from "@/components/newsletter-band";
import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";
import { Wordmark } from "@/components/wordmark";

export default function GetInvolved() {
  const copy = useSiteCopy();

  return (
    <div>
      <PageMeta
        title="Get Involved — All's Well"
        description="Join the All's Well community: apply to write with us, coffee chat with our e-board, and hear about events first."
        ogDescription="Join the All's Well community."
      />
      {/* Laid out like the home hero: heading on a screen-filling photo on phones. */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="contents lg:flex lg:flex-col lg:justify-center lg:py-20 lg:pl-[6%] lg:pr-12">
          <h1
            {...reveal(0)}
            className="heading-xl z-10 col-start-1 row-start-1 mx-8 mb-10 max-w-[14ch] self-end uppercase text-white drop-shadow-md lg:m-0 lg:self-auto lg:text-foreground lg:drop-shadow-none"
          >
            {copy.getInvolvedHeading}
          </h1>
        </div>
        <div className="relative col-start-1 row-start-1 overflow-hidden max-lg:hero-fill lg:col-start-2">
          <PagePhoto
            slot="getInvolved"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="hero-settle h-full min-h-[360px] w-full"
          />
          <div className="hero-scrim lg:hidden" />
        </div>
      </section>

      {/* Closing call to action, on a tinted panel so it reads as its own moment. */}
      <section className="px-4 py-24 lg:px-8">
        <div
          {...reveal()}
          className="mx-auto max-w-[1400px] rounded-3xl bg-brand-soft px-8 py-20 text-center lg:py-28"
        >
          <p className="text-6xl leading-none lg:text-8xl">
            <Wordmark />
          </p>
          <h2 className="heading-xl mt-6 uppercase">{copy.getInvolvedJoinHeading}</h2>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PillButton href={copy.getInvolvedCoffeeChatUrl}>
              {copy.getInvolvedCoffeeChatButton}
            </PillButton>
            <PillButton href={copy.getInvolvedInterestFormUrl}>
              {copy.getInvolvedInterestFormButton}
            </PillButton>
          </div>
          <div className="mt-4 flex justify-center">
            <PillButton href={LINKS.generalInterest}>GENERAL INTEREST</PillButton>
          </div>
          <p className="mt-12 text-lg">
            {copy.getInvolvedEmailPrompt}{" "}
            <a href={mailto(copy.contactEmail)} className="link-underline font-bold">
              {copy.contactEmail.trim()}
            </a>
          </p>
        </div>
      </section>

      <NewsletterBand />
    </div>
  );
}
