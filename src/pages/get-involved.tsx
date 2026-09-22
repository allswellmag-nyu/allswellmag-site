import { LINKS } from "@/lib/links";
import { OutlineButton, PillButton } from "@/components/ui-bits";
import { PageMeta } from "@/components/page-meta";
import { reveal } from "@/lib/reveal";

export default function GetInvolved() {
  return (
    <div>
      <PageMeta
        title="Get Involved — All's Well"
        description="Join the All's Well community: coffee chat our e-board and subscribe to our Substack."
        ogDescription="Join the All's Well community."
      />
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-20 lg:pl-[6%] lg:pr-12">
          <h1 {...reveal(0)} className="heading-xl max-w-[14ch] uppercase">
            Get involved with All&apos;s Well
          </h1>
          <p {...reveal(1)} className="mt-5 max-w-md text-xl leading-snug">
            Connecting students with industry professionals
          </p>
          <div {...reveal(2)} className="mt-8 flex flex-wrap gap-4">
            <PillButton href={LINKS.interestForm}>COFFEE CHAT FORM</PillButton>
            <PillButton href={LINKS.substack}>SUBSTACK</PillButton>
          </div>
        </div>
        <div className="overflow-hidden">
          <img
            decoding="async"
            src="/images/eboard-group.jpg"
            alt="All's Well community"
            className="hero-settle h-full min-h-[360px] w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-section">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-8 py-20 text-center md:grid-cols-2">
          {["WRITE WITH US", "COME TO OUR EVENTS"].map((title, i) => (
            <div key={title} {...reveal(i)} className="flex flex-col items-center">
              <h2 className="text-4xl font-bold tracking-tight">{title}</h2>
              <p className="mt-6 max-w-md text-base leading-snug">
                Insert short mission statement. Connecting students with industry professionals.
                Insert short mission statement. Connecting students with industry professionals.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section {...reveal()} className="mx-auto max-w-[1400px] px-8 py-24 text-center">
        <h2 className="heading-lg uppercase">Ready to join?</h2>
        <div className="mt-8 flex justify-center">
          <OutlineButton href={LINKS.interestForm}>COFFEE CHAT FORM</OutlineButton>
        </div>
      </section>
    </div>
  );
}
