import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section aria-labelledby="home-hero-title" className="relative isolate overflow-hidden bg-[#071b33] text-white">
      <Image src="/hero-slide-1.webp" alt="SAK facilitator leading a training session for beauty business professionals" fill preload sizes="100vw" className="-z-30 object-cover object-[68%_center]" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(7,27,51,0.97)_0%,rgba(7,27,51,0.87)_35%,rgba(7,27,51,0.38)_72%,rgba(7,27,51,0.18)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071b33]/60 via-transparent to-[#071b33]/25" />
      <div className="relative mx-auto grid min-h-[760px] max-w-[1440px] items-end gap-12 px-6 pb-10 pt-[160px] sm:px-10 sm:pb-12 lg:min-h-[790px] lg:grid-cols-[1.5fr_1fr] lg:gap-6 lg:px-12 lg:pb-16 lg:pt-[180px] xl:px-14">
        <div className="relative z-10 max-w-[800px]">
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[#efc5ce]">For the business behind the beauty</p>
          <h1 id="home-hero-title" className="mt-5 text-[clamp(3.25rem,5.7vw,5.6rem)] font-medium leading-[1.03] tracking-[-0.04em]" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
            Helping beauty<br className="hidden sm:block" /> businesses<br className="hidden sm:block" /> <span className="text-[#efc5ce]">launch, manage<br className="hidden xl:block" /> &amp; grow.</span>
          </h1>
          <p className="mt-7 max-w-[560px] text-base leading-7 text-[#e0e5eb] sm:text-lg sm:leading-8">From finding the right team to designing your space and website, we help you build a stronger salon, spa or barbershop.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/contact#enquiry" className="inline-flex min-h-14 items-center justify-center bg-[#e4afbc] px-7 text-base font-semibold text-[#071b33] transition-colors hover:bg-[#f0c5cf] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Book a Consultation</Link>
            <Link href="/services" className="inline-flex min-h-12 items-center border-b border-white/60 text-base font-medium text-white transition-colors hover:border-[#efc5ce] hover:text-[#efc5ce] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore Our Services</Link>
          </div>
        </div>
        <div className="relative isolate w-full max-w-[470px] justify-self-end lg:pb-1">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-[245px] -right-[360px] -z-10 hidden h-[760px] w-[760px] rounded-full border-[88px] border-[#d9a3af] sm:block lg:-bottom-[310px] lg:-right-[380px] lg:h-[840px] lg:w-[840px] lg:border-[96px]" />
          <aside aria-label="SAK business support" className="relative border border-white/15 bg-[#071b33] p-6 shadow-2xl sm:p-8">
            <p className="text-3xl leading-tight text-[#efc5ce] sm:text-4xl" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>One partner.<br />Your next chapter.</p>
            <p className="mt-3 text-sm leading-6 text-[#d5dce4]">Practical support for your people, your space and your business.</p>
            <div className="mt-6 h-px bg-[#d9a3af]" />
            <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm leading-5 text-white">
              <span>Recruitment &amp; training</span><span>Interior design &amp; setup</span><span>Websites &amp; digital growth</span><span>Business systems &amp; advisory</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
