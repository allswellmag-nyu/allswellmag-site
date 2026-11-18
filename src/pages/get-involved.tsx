import { mailto } from "@/lib/links";
import { PillButton } from "@/components/ui-bits";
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
        description="Join the All's Well community: fill out our interest form or book a coffee chat with our e-board."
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
          {/* The interest form sits right under the coffee chat button; same width, stacked. */}
          <div
            {...reveal(2)}
            className="mx-8 mb-16 mt-8 flex w-fit flex-col items-stretch gap-4 text-center lg:m-0 lg:mt-8"
          >
            <PillButton href={copy.getInvolvedCoffeeChatUrl}>
              {copy.getInvolvedCoffeeChatButton}
            </PillButton>
            <PillButton href={copy.getInvolvedInterestFormUrl}>
              {copy.getInvolvedInterestFormButton}
            </PillButton>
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

      {/* Ways to get involved, with the contact email under them. */}
      <section className="bg-section">
        <div className="mx-auto max-w-[1200px] px-8 py-20 text-center">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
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
          <p {...reveal()} className="mt-16 text-base">
            {copy.getInvolvedEmailPrompt}{" "}
            <a href={mailto(copy.contactEmail)} className="link-underline font-bold">
              {copy.contactEmail.trim()}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
