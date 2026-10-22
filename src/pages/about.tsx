import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";

export default function About() {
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
              We saw a gap. We filled it.
            </h2>
            <div className="mt-8 max-w-md space-y-4 text-lg leading-snug">
              <p>
                NYU has nearly 30,000 undergraduate students &mdash; and until now, no organization
                dedicated to the beauty and wellness industries.
              </p>
              <p>
                The wellness industry is worth $6.8 trillion. The beauty industry is worth $625
                billion. They&apos;re two of the fastest-growing, most dynamic industries in the
                world, yet NYU had no space for students who wanted to break into them. No club. No
                community. No pipeline.
              </p>
              <p className="font-bold">That changes with All&apos;s Well.</p>
              <p>
                Founded in Spring 2026 by Veronica DeMornay-O&apos;Neal, All&apos;s Well is
                NYU&apos;s beauty and wellness media and networking organization. We connect
                ambitious students with real professionals, real opportunities, and real experience
                in the beauty and wellness space.
              </p>
            </div>
          </div>
          <div {...reveal(1)} className="flex flex-col items-center text-center">
            <p className="text-sm font-bold tracking-wide">MISSION</p>
            <h2 className="mt-4 max-w-[10ch] text-4xl font-bold tracking-tight lg:text-5xl">
              Your way in.
            </h2>
            <div className="mt-8 max-w-md space-y-4 text-lg leading-snug">
              <p>
                All&apos;s Well gives NYU students a real foothold in the beauty and wellness
                industries before they graduate.
              </p>
              <p>
                Through interviews, events, and community, we connect students directly with the
                founders, creators, and leaders shaping these industries right now. Whether
                you&apos;re building a career in journalism, marketing, brand strategy, or product
                development, All&apos;s Well is where that journey starts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
