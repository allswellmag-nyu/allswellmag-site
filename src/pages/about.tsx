import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";

export default function About() {
  return (
    <div>
      <PageMeta
        title="About — All's Well"
        description="Welcome to All's Well: our mission and what we do as a beauty and wellness interview magazine."
        ogDescription="Our mission and what we do at All's Well."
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
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-8 py-24 text-center md:grid-cols-2">
          {["OUR MISSION", "WHAT WE DO"].map((title, i) => (
            <div key={title} {...reveal(i)} className="flex flex-col items-center">
              <h2 className="max-w-[8ch] text-4xl font-bold tracking-tight lg:text-5xl">{title}</h2>
              <p className="mt-8 max-w-xs text-lg leading-snug">
                Insert short mission statement. Connecting students with industry professionals.
                Insert short mission statement. Connecting students with industry professionals.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
