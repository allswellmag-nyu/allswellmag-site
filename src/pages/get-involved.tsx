import { ArrowRight } from "lucide-react";
import { LINKS, external, mailto } from "@/lib/links";
import { PillButton } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { NewsletterBand } from "@/components/newsletter-band";
import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";
import { DEFAULT_COPY } from "@/lib/default-copy";
import { splitParagraphs } from "@/lib/utils";

// One-line stand-ins left in the Studio ("Details coming soon.") leave the cards looking empty,
// so short card text falls back to the fuller defaults.
const fuller = (text: string, fallback: string) => (text.trim().length < 60 ? fallback : text);

export default function GetInvolved() {
  const copy = useSiteCopy();

  // The three ways in, each with its own next step.
  const ways = [
    {
      title: copy.getInvolvedWriteTitle,
      body: fuller(copy.getInvolvedWriteBody, DEFAULT_COPY.getInvolvedWriteBody),
      cta: copy.getInvolvedInterestFormButton,
      href: copy.getInvolvedInterestFormUrl,
    },
    {
      title: copy.getInvolvedEventsTitle,
      body: fuller(copy.getInvolvedEventsBody, DEFAULT_COPY.getInvolvedEventsBody),
      cta: "SUBSCRIBE TO OUR NEWSLETTER",
      href: LINKS.newsletter,
    },
    {
      title: copy.getInvolvedChatTitle,
      body: copy.getInvolvedChatBody,
      cta: copy.getInvolvedCoffeeChatButton,
      href: copy.getInvolvedCoffeeChatUrl,
    },
  ];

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
          <p {...reveal(1)} className="mx-8 mt-8 max-w-md text-xl leading-snug lg:mx-0 lg:mt-5">
            {copy.getInvolvedSubheading}
          </p>
          {/* Apply sits right under the coffee chat button; each button fits its own label. */}
          <div
            {...reveal(2)}
            className="mx-8 mb-16 mt-8 flex flex-col items-start gap-4 lg:m-0 lg:mt-8"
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

      {/* Ways to get involved */}
      <section className="mx-auto max-w-[1400px] px-8 py-24">
        <h2 {...reveal()} className="heading-lg uppercase">
          Ways to get involved
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ways.map(({ title, body, cta, href }, i) => (
            <article
              key={i}
              {...reveal(i)}
              className="flex flex-col rounded-2xl bg-section p-8 shadow-[var(--shadow-soft)] lg:p-10"
            >
              <span className="text-5xl font-bold leading-none tracking-tight text-brand">
                0{i + 1}
              </span>
              <h3 className="mt-6 text-2xl font-bold uppercase leading-tight tracking-tight">
                {title}
              </h3>
              <div className="mt-4 grow space-y-4 text-lg leading-snug">
                {splitParagraphs(body).map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
              <a
                href={href}
                {...external}
                className="group mt-8 inline-flex items-center gap-3 text-sm font-bold tracking-wide transition-opacity hover:opacity-70"
              >
                {cta}
                <ArrowRight
                  className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
                  strokeWidth={1.5}
                />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Closing call to action, on a tinted panel so it reads as its own moment. */}
      <section className="px-4 pb-24 lg:px-8">
        <div
          {...reveal()}
          className="mx-auto max-w-[1400px] rounded-3xl bg-brand-soft px-8 py-20 text-center lg:py-28"
        >
          <p className="font-display text-6xl italic leading-none tracking-[-0.04em] text-brand lg:text-8xl">
            All&apos;s Well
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
