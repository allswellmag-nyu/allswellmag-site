import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { useSiteCopy } from "@/lib/sanity";

export default function About() {
  const copy = useSiteCopy();

  return (
    <div>
      <PageMeta
        title="About — All's Well"
        description="NYU has nearly 30,000 undergraduates and, until All's Well, no organization for the beauty and wellness industries. Learn our story and mission."
        ogDescription="Our story and mission at All's Well."
      />
      <section className="relative overflow-hidden">
        <PagePhoto
          slot="aboutHero"
          sizes="100vw"
          className="hero-settle w-full max-lg:hero-fill lg:h-[680px]"
        />
        <div className="hero-scrim" />
        <h1
          {...reveal(1)}
          className="absolute bottom-10 left-0 w-full px-8 text-center text-5xl font-bold uppercase tracking-tight text-white drop-shadow-md lg:text-7xl lg:bottom-[22%]"
        >
          Welcome to{" "}
          <span className="font-display italic capitalize tracking-[-0.05em] text-brand">
            All&apos;s Well
          </span>
        </h1>
      </section>

      <section className="bg-section">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-8 py-24 md:grid-cols-2">
          <div {...reveal(0)} className="flex flex-col items-center text-center">
            <p className="text-sm font-bold tracking-wide">ABOUT</p>
            <h2 className="mt-4 max-w-[10ch] text-4xl font-bold tracking-tight lg:text-5xl">
              {copy.aboutHeading}
            </h2>
            <div className="mt-8 max-w-md space-y-4 text-lg leading-snug">
              {copy.aboutBody.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p className="font-bold">{copy.aboutHighlight}</p>
              {copy.aboutClosing.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
          <div {...reveal(1)} className="flex flex-col items-center text-center">
            <p className="text-sm font-bold tracking-wide">MISSION</p>
            <h2 className="mt-4 max-w-[10ch] text-4xl font-bold tracking-tight lg:text-5xl">
              {copy.missionHeading}
            </h2>
            <div className="mt-8 max-w-md space-y-4 text-lg leading-snug">
              {copy.missionBody.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
