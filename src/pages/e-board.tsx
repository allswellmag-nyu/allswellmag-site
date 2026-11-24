import { Mail } from "lucide-react";
import { OutlineButton } from "@/components/ui-bits";
import { NewsletterBand } from "@/components/newsletter-band";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";
import { headshot, useLeadership } from "@/lib/leadership";
import { CardSkeletons, EmptyNote } from "@/components/content-state";
import { Wordmark } from "@/components/wordmark";

export default function EBoard() {
  const { data: members, error } = useLeadership();
  const copy = useSiteCopy();

  return (
    <div>
      <PageMeta
        title="E-Board — All's Well"
        description="Meet the All's Well e-board and coffee chat us to learn how to get involved."
        ogDescription="Meet the All's Well e-board."
      />
      <section className="mx-auto max-w-[1400px] px-8 pb-10 pt-16">
        <h1 className="text-center text-5xl display-caps uppercase lg:text-6xl">
          Meet the <Wordmark /> E-Board
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-center text-lg leading-snug">
          The students building All&apos;s Well.
        </p>

        {/* Always three across: photos, gaps and text shrink together on narrow screens. */}
        <div className="mx-auto mt-14 grid max-w-[60rem] grid-cols-3 gap-x-[6.25%] gap-y-[clamp(1.75rem,6vw,4rem)]">
          {error ? (
            <EmptyNote>The e-board couldn't load. Please refresh the page.</EmptyNote>
          ) : !members ? (
            <CardSkeletons count={6} />
          ) : members.length === 0 ? (
            <EmptyNote>Meet the e-board here soon.</EmptyNote>
          ) : (
            members.map((m, i) => (
              <article key={m._id} {...reveal(i % 3)}>
                <div className="img-frame">
                  <img
                    decoding="async"
                    loading="lazy"
                    {...headshot(m)}
                    alt={m.photo.alt ?? m.name}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <p className="mt-[clamp(0.6rem,1.6vw,1.25rem)] text-[clamp(0.5rem,1.15vw,0.6875rem)] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  {m.position}
                </p>
                <h3 className="mt-1 text-[clamp(0.8125rem,2.3vw,1.375rem)] font-bold leading-tight tracking-tight">
                  {m.name}
                </h3>
                {m.bio && (
                  <p className="mt-2 whitespace-pre-line text-[clamp(0.6875rem,1.6vw,0.9375rem)] leading-snug">
                    {m.bio}
                  </p>
                )}
                {m.email && (
                  <a
                    href={`mailto:${m.email}`}
                    className="link-underline mt-3 inline-flex items-center gap-2 text-[clamp(0.625rem,1.4vw,0.875rem)] [overflow-wrap:anywhere]"
                  >
                    <Mail className="size-[1.1em] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    {m.email}
                  </a>
                )}
              </article>
            ))
          )}
        </div>
      </section>

      <section className="mt-10 grid grid-cols-1 lg:grid-cols-2">
        <div className="group overflow-hidden">
          <PagePhoto
            slot="eboardGroup"
            sizes="(min-width: 1024px) 50vw, 100vw"
            lazy
            className="aspect-[4/5] w-full transition-transform lg:aspect-auto lg:h-full lg:min-h-[380px] duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </div>
        <div {...reveal()} className="flex flex-col justify-center px-8 py-16 lg:px-16">
          <h2 className="heading-tight max-w-[16ch] text-4xl lg:text-5xl">
            Coffee chat our e-board to learn how <span className="italic">you</span> can get
            involved
          </h2>
          <div className="mt-8">
            <OutlineButton href={copy.getInvolvedCoffeeChatUrl}>
              {copy.getInvolvedCoffeeChatButton}
            </OutlineButton>
          </div>
        </div>
      </section>

      <NewsletterBand />
    </div>
  );
}
