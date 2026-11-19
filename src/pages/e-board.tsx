import { Mail } from "lucide-react";
import { OutlineButton } from "@/components/ui-bits";
import { NewsletterBand } from "@/components/newsletter-band";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { QUERIES, sanityImg, useSanityQuery, useSiteCopy, type EBoardMember } from "@/lib/sanity";
import { CardSkeletons, EmptyNote } from "@/components/content-state";
import { Wordmark } from "@/components/wordmark";

// Headshots bundled in public/photos, matched by first name. They take the place of the photo in
// the Studio; delete a file here to show the Studio photo again.
const HEADSHOTS = new Set([
  "adriana",
  "allyson",
  "barbara",
  "elise",
  "ella",
  "emily",
  "eva",
  "isabelle",
  "jessica",
  "maura",
  "olivia",
  "phillip",
  "sophia",
]);

// No longer on the board. Better: switch them off in the Studio (Active), then remove them here.
const HIDDEN = new Set(["kythe", "angie"]);

const firstName = (name: string) =>
  (name.trim().split(/\s+/)[0] ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function headshot(m: EBoardMember) {
  const first = firstName(m.name);
  return HEADSHOTS.has(first)
    ? { src: `/photos/${first}.jpg`, width: 800, height: 800 }
    : sanityImg(m.photo, 4 / 5);
}

export default function EBoard() {
  const { data: allMembers, error } = useSanityQuery<EBoardMember[]>(QUERIES.eboard);
  const members = allMembers?.filter((m) => !HIDDEN.has(firstName(m.name)));
  const copy = useSiteCopy();

  return (
    <div>
      <PageMeta
        title="E-Board — All's Well"
        description="Meet the All's Well e-board and coffee chat us to learn how to get involved."
        ogDescription="Meet the All's Well e-board."
      />
      <section className="mx-auto max-w-[1400px] px-8 pb-10 pt-16">
        <h1 className="text-center text-5xl font-bold uppercase tracking-tight lg:text-6xl">
          Meet the <Wordmark /> E-Board
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-center text-lg leading-snug">
          The students building All&apos;s Well.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  {m.position}
                </p>
                <h3 className="mt-1.5 text-2xl font-bold leading-tight tracking-tight">{m.name}</h3>
                {m.bio && (
                  <p className="mt-2 whitespace-pre-line text-base leading-snug">{m.bio}</p>
                )}
                {m.email && (
                  <a
                    href={`mailto:${m.email}`}
                    className="link-underline mt-3 inline-flex items-center gap-2 text-sm"
                  >
                    <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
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
          <h2 className="max-w-[16ch] text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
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
