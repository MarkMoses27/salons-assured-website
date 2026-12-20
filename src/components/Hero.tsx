import { areas as positions } from "../app/business-consultants/areas";
import Image from "next/image";
import Link from "next/link";

const shortcuts = [
  ["Hire & train staff", "recruitment-staffing"],
  ["Design & set up my salon", "interior-design"],
  ["Build my website", "digital-growth"],
  ["Improve daily operations", "business-systems"],
] as const;

export default function Hero() {
  return (
    <section aria-labelledby="home-hero-title" className="relative isolate overflow-hidden bg-[#071b33] text-white">
      <div className="absolute inset-y-0 right-0 -z-30 w-full lg:w-[82%]">
        <Image src="/sak-event-featured.webp" alt="A facilitator addressing salon professionals at a SAK workshop" fill preload sizes="(min-width: 1024px) 82vw, 100vw" className="object-cover object-[52%_45%]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(7,27,51,.64),rgba(7,27,51,.92)_55%,#071b33)] lg:bg-[linear-gradient(90deg,#071b33_8%,rgba(7,27,51,.98)_18%,rgba(7,27,51,.84)_41%,rgba(7,27,51,.12)_72%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[19rem] -right-[20rem] hidden size-[40rem] rounded-full border-[46px] border-[#d9a3af] lg:block" />
      <div className="relative mx-auto grid min-h-[680px] max-w-[1440px] items-end gap-12 px-6 pb-10 pt-[160px] sm:px-10 sm:pb-12 lg:min-h-[690px] lg:grid-cols-[1.5fr_1fr] lg:gap-6 lg:px-12 lg:pb-10 lg:pt-[180px] xl:px-14">
        <div className="relative z-10 min-w-0 max-w-[800px] lg:-translate-y-10">
          <div className="vacancy-banner">
            <a href="/business-consultants" aria-label="We’re hiring consultants, managers and trainers. View all seven positions and apply.">
              <strong>We’re hiring</strong>
              <span className="vacancy-window" aria-hidden="true">
                <span className="vacancy-track">
                  {[0, 1].map(copy => (
                    <span key={copy}>
                      {positions.map(title => <span key={title}>{title}</span>)}
                    </span>
                  ))}
                </span>
              </span>
              <strong>Apply now →</strong>
            </a>
            <label className="vacancy-control">
              <input type="checkbox" className="sr-only" aria-label="Pause scrolling job titles" />
              <span aria-hidden="true" />
            </label>
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[#efc5ce]">Beauty business consulting</p>
          <h1 id="home-hero-title" className="mt-5 text-[clamp(2.65rem,5.2vw,5.1rem)] font-medium leading-[1.03] tracking-[-0.04em]" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
            Launch your salon. <span className="block text-[#efc5ce]">Grow your business.</span>
          </h1>
          <p className="mt-7 max-w-[560px] text-base leading-7 text-[#e0e5eb] sm:text-lg sm:leading-8">We help salon, spa and barbershop owners hire and train staff, design their spaces, build websites and improve daily operations.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/contact#enquiry" className="inline-flex min-h-14 items-center justify-center bg-[#e4afbc] px-7 text-base font-semibold text-[#071b33] transition-colors hover:bg-[#f0c5cf] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Book a Consultation</Link>

          </div>
        </div>
        <div className="relative isolate w-full max-w-[470px] justify-self-end lg:pb-1">
          <aside aria-labelledby="hero-services" className="border-t-2 border-[#d9a3af] bg-[#071b33] px-6 py-5 sm:px-7">
            <h2 id="hero-services" className="text-[1.75rem] leading-tight" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>What do you need help with?</h2>
            <ul className="mt-4 grid gap-x-5 sm:grid-cols-2">
              {shortcuts.map(([label, target]) => (
                <li key={target} className="border-t border-white/20">
                  <Link href={`/services#${target}`} className="flex min-h-14 items-center justify-between gap-2 py-2 text-sm font-medium hover:text-[#efc5ce] focus-visible:outline-2 focus-visible:outline-[#efc5ce]">
                    {label}<span aria-hidden="true" className="text-[#efc5ce]">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
