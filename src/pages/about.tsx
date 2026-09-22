import { PageMeta } from "@/components/page-meta";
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
        <img
          decoding="async"
          src="/images/about-hero.jpg"
          alt="Two women in robes with coffee"
          className="hero-settle h-[520px] w-full object-cover object-[center_28%] lg:h-[680px]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[oklch(0.2_0.03_240/0.55)] via-[oklch(0.2_0.03_240/0.12)] to-transparent" />
        <h1
          {...reveal(1)}
          className="absolute bottom-[22%] left-0 w-full px-8 text-center text-5xl font-bold uppercase tracking-tight text-white drop-shadow-md lg:text-7xl"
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
