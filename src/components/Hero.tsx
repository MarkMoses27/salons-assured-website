import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section aria-labelledby="home-hero-title" className="bg-[#071b33] px-4 pb-5 pt-[108px] text-white sm:px-6 sm:pb-8 sm:pt-[116px] lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-4 lg:grid-cols-[1.08fr_1fr] lg:gap-5">
          <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#10263d] px-6 py-9 sm:px-10 sm:py-12 lg:min-h-[620px] lg:px-12 lg:py-12 xl:px-14">
            <div>
              <p className="text-sm font-semibold tracking-[0.12em] text-[#e4afbc]">YOUR BEAUTY BUSINESS GROWTH PARTNER</p>
              <h1 id="home-hero-title" className="mt-7 max-w-[640px] text-[clamp(3.15rem,5.3vw,5.4rem)] font-medium leading-[1.02] tracking-[-0.045em]" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
                Build a beauty business <span className="text-[#e4afbc]">that works.</span>
              </h1>
              <p className="mt-6 max-w-[540px] text-base leading-7 text-[#d5dce4] sm:text-lg sm:leading-8">
                From recruitment and training to interior design, websites and daily operations, SAK helps you launch, manage and grow your salon, spa or barbershop.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact#enquiry" className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#e4afbc] px-7 text-base font-semibold text-[#071b33] transition-colors hover:bg-[#f0c5cf] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4afbc]">Book a Consultation</Link>
                <Link href="/services" className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/35 px-7 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore Our Services</Link>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-sm text-[#c8d3df]">
              <span>People &amp; training</span><span>Spaces &amp; websites</span><span>Business support</span>
            </div>
          </div>
          <figure className="relative m-0 min-h-[340px] overflow-hidden rounded-[28px] bg-[#26394b] sm:min-h-[440px] lg:min-h-[620px]">
            <Image src="/hero-slide-1.webp" alt="A SAK facilitator speaking to beauty business professionals at a training session" fill preload sizes="(min-width: 1464px) 675px, (min-width: 1024px) 47vw, 100vw" className="object-cover object-[70%_center]" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#071b33]/90 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="text-sm font-semibold tracking-[0.1em] text-[#efc5ce]">SALONS ASSURED KENYA</p>
              <p className="mt-2 max-w-[380px] text-2xl font-medium leading-tight sm:text-3xl" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>Practical support.<br />Stronger beauty businesses.</p>
            </figcaption>
          </figure>
        </div>
        <div className="flex flex-col justify-between gap-2 px-2 pb-1 pt-6 text-sm leading-6 text-[#c8d3df] sm:flex-row sm:gap-8 sm:px-3">
          <p>For salon, spa and barbershop owners ready for their next chapter.</p>
          <p className="font-medium text-[#e4afbc]">Launch. Manage. Grow.</p>
        </div>
      </div>
    </section>
  );
}
