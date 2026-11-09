import { LINKS, mailto } from "@/lib/links";
import { OutlineButton, PillButton } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";
import { splitParagraphs } from "@/lib/utils";

export default function GetInvolved() {
  const copy = useSiteCopy();

  return (
    <div>
      <PageMeta
        title="Get Involved — All's Well"
        description="Join the All's Well community: coffee chat our e-board and subscribe to our Substack."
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
          <p {...reveal(1)} className="mx-8 mt-8 max-w-md text-xl leading-snug lg:mx-0 lg:mt-5">
            {copy.getInvolvedSubheading}
          </p>
          <div {...reveal(2)} className="mx-8 mb-16 mt-8 flex flex-wrap gap-4 lg:m-0 lg:mt-8">
            <PillButton href={copy.getInvolvedCoffeeChatUrl}>
              {copy.getInvolvedCoffeeChatButton}
            </PillButton>
            <PillButton href={LINKS.substack}>{copy.getInvolvedSubstackButton}</PillButton>
          </div>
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

      <section className="bg-section">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-8 py-20 text-center md:grid-cols-2">
          {[
            { title: copy.getInvolvedWriteTitle, body: copy.getInvolvedWriteBody },
            { title: copy.getInvolvedEventsTitle, body: copy.getInvolvedEventsBody },
          ].map(({ title, body }, i) => (
            <div key={i} {...reveal(i)} className="flex flex-col items-center">
              <h2 className="text-4xl font-bold tracking-tight">{title}</h2>
              {splitParagraphs(body).map((para, j) => (
                <p key={j} className="mt-6 max-w-md text-base leading-snug">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section {...reveal()} className="mx-auto max-w-[1400px] px-8 py-24 text-center">
        <h2 className="heading-lg uppercase">{copy.getInvolvedJoinHeading}</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <OutlineButton href={copy.getInvolvedCoffeeChatUrl}>
            {copy.getInvolvedJoinCoffeeChatButton}
          </OutlineButton>
          <OutlineButton href={copy.getInvolvedInterestFormUrl}>
            {copy.getInvolvedInterestButton}
          </OutlineButton>
        </div>
        <p className="mt-8 text-base">
          {copy.getInvolvedEmailPrompt}{" "}
          <a href={mailto(copy.contactEmail)} className="link-underline">
            {copy.contactEmail.trim()}
          </a>
        </p>
      </section>
    </div>
  );
}
