import { PillButton } from "@/components/ui-bits";
import { LINKS } from "@/lib/links";
import { PageMeta } from "@/components/page-meta";
import { PagePhoto } from "@/components/page-photo";
import { reveal } from "@/lib/reveal";
import { Wordmark } from "@/components/wordmark";

const HOLIDAY_PARTY = {
  rsvpUrl: "https://api.ami.app/c?share_token=0844cdbf70ea4215adc16b0ba5c4ad5d",
  // The listing hides itself once the party is over (end of Dec 6 in New York) and the
  // page falls back to "Events coming soon".
  endsAt: new Date("2026-12-07T05:00:00Z"),
};

const DETAILS = [
  { label: "When", value: "Sunday, December 6th" },
  { label: "Time", value: "3pm" },
  { label: "Where", value: "401 Broadway, Suite 1912" },
];

function HolidayParty() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-8 py-12 max-lg:px-5 max-lg:pb-0 max-lg:pt-8 lg:py-16">
        <img
          src="/images/holiday-party-2026.jpg"
          alt="Invitation to the All's Well Holiday Party: December 6th, 3pm, 401 Broadway. RSVP required. The more the merrier."
          width={915}
          height={1280}
          className="w-full max-w-[460px] shadow-lg"
        />
      </div>
      <div
        {...reveal()}
        className="flex flex-col justify-center px-8 py-16 max-lg:px-6 max-lg:pb-14 max-lg:pt-8 lg:px-16"
      >
        <p className="text-base font-bold uppercase tracking-[0.2em] text-foreground lg:text-lg">
          Upcoming event
        </p>
        <h2 className="mt-4 text-4xl display-caps uppercase max-lg:mt-3 max-lg:text-[2rem] max-lg:leading-tight lg:text-5xl">
          All&apos;s Well Holiday Party
        </h2>

        <dl className="mt-8 space-y-3 text-lg max-lg:mt-6 max-lg:text-base">
          {DETAILS.map((d) => (
            <div key={d.label} className="flex gap-3">
              <dt className="w-20 shrink-0 font-bold uppercase tracking-wide">{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 max-w-xl space-y-5 text-lg leading-snug max-lg:mt-6 max-lg:space-y-4 max-lg:text-base">
          <p>
            We will be providing snacks, drinks and dessert. The more the merrier, so feel free to
            bring friends and share with anyone who will bring the holiday spirit! We will also have
            products available as gifts, including a special surprise from Tarte Cosmetics.
          </p>
          <p>
            <span className="font-bold">White Elephant gift exchange (optional):</span> a $5 small,
            cute and funny exchange. To participate, just bring a wrapped $5 gift and we&apos;ll
            take care of the rest!
          </p>
          <p>
            <span className="font-bold">RSVP required.</span>
          </p>
        </div>

        <div className="mt-10 max-lg:mt-8">
          <PillButton
            href={HOLIDAY_PARTY.rsvpUrl}
            className="max-lg:block max-lg:w-full max-lg:text-center"
          >
            RSVP HERE
          </PillButton>
        </div>
      </div>
    </section>
  );
}

function ComingSoon({ more = false }: { more?: boolean }) {
  return (
    <section className="bg-section">
      <div {...reveal()} className="mx-auto max-w-[900px] px-8 py-24 text-center">
        <h2 className="heading-lg uppercase">{more ? "More events" : "Events"} coming soon</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-snug">
          Subscribe to our newsletter to be the first to hear when they&apos;re announced.
        </p>
        <div className="mt-10">
          <PillButton href={LINKS.newsletter}>SUBSCRIBE TO OUR NEWSLETTER</PillButton>
        </div>
      </div>
    </section>
  );
}

export default function Events() {
  const partyIsUpcoming = Date.now() < HOLIDAY_PARTY.endsAt.getTime();

  return (
    <div>
      <PageMeta
        title="Events — All's Well"
        description={
          partyIsUpcoming
            ? "Join us for the All's Well Holiday Party on Sunday, December 6th at 3pm, 401 Broadway. RSVP required."
            : "All's Well events are coming soon. Subscribe to our newsletter to hear first."
        }
        ogDescription="What is happening at All's Well."
      />
      <section className="relative overflow-hidden">
        <PagePhoto
          slot="eventsHero"
          sizes="100vw"
          className="hero-settle w-full max-lg:hero-fill lg:h-[520px]"
        />
        <div className="hero-scrim" />
        <h1
          {...reveal(1)}
          className="absolute bottom-10 left-0 w-full px-8 text-4xl display-caps uppercase text-white drop-shadow-md lg:px-[5%] lg:text-6xl lg:bottom-[22%]"
        >
          What is happening at <Wordmark />
        </h1>
      </section>

      {partyIsUpcoming && <HolidayParty />}
      <ComingSoon more={partyIsUpcoming} />
    </div>
  );
}
