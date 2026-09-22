import { LINKS, external } from "@/lib/links";
import { OutlineButton } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { reveal } from "@/lib/reveal";
import { QUERIES, sanityImg, useSanityQuery, type Interview } from "@/lib/sanity";
import { CardSkeletons, EmptyNote } from "@/components/content-state";

export default function Interviews() {
  const { data: interviews, error } = useSanityQuery<Interview[]>(QUERIES.interviews);

  return (
    <div>
      <PageMeta
        title="Interviews — All's Well"
        description="Read all of our beauty and wellness interviews on the All's Well Substack."
        ogDescription="Read all of our interviews on the All's Well Substack."
      />
      <section className="relative overflow-hidden">
        <img
          decoding="async"
          src="/images/substack-banner.jpg"
          alt="Model in bed with eye patches"
          className="hero-settle h-[320px] w-full object-cover lg:h-[380px]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-white/25 to-transparent" />
        <div {...reveal(1)} className="absolute inset-0 flex items-center gap-10 px-8 lg:px-[6%]">
          <h1 className="max-w-[14ch] text-4xl font-bold uppercase leading-[1.05] tracking-tight lg:text-5xl">
            Read all our interviews on Substack
          </h1>
          <OutlineButton href={LINKS.substack}>SUBSTACK</OutlineButton>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-8 py-20">
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-3">
          {error ? (
            <EmptyNote>Interviews couldn't load. Please refresh the page.</EmptyNote>
          ) : !interviews ? (
            <CardSkeletons count={6} />
          ) : interviews.length === 0 ? (
            <EmptyNote>New interviews are coming soon.</EmptyNote>
          ) : (
            interviews.map((item, i) => (
              <article key={item._id} {...reveal(i % 3)}>
                <div className="img-frame">
                  <img
                    decoding="async"
                    loading="lazy"
                    {...sanityImg(item.cover, 4 / 5)}
                    alt={item.cover.alt ?? ""}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <h3 className="mt-6 max-w-[18ch] text-2xl font-bold leading-tight">{item.title}</h3>
                <a
                  href={item.url ?? LINKS.substack}
                  {...external}
                  className="link-underline mt-3 inline-block text-lg tracking-wide"
                >
                  READ ON SUBSTACK
                </a>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
