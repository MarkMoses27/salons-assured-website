import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Elevate 2026 | Convention Recap & Attendee Support",
  description: "Elevate Beauty Business Convention took place on 17–18 November 2026 in Nairobi. Explore the convention themes and contact SAK for certificates, payments and feedback.",
  alternates: { canonical: "/ebbc2026" },
};

const themes = [
  ["People & leadership", "Building stronger teams, service standards and leadership in beauty businesses."],
  ["Systems & business growth", "Practical conversations about operations, accountability and sustainable growth."],
  ["Industry connections", "Bringing together beauty professionals, business owners, suppliers and industry partners."],
];

export default function ElevateRecapPage() {
  return (
    <main className="bg-[#f7f4f0] pb-20 pt-32 text-[#071b33]">
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#935467]">17–18 November 2026 · Nairobi, Kenya · Event concluded</p>
        <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-tight sm:text-7xl">Thank you for being part of Elevate 2026.</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">The Elevate Beauty Business Convention has concluded. Thank you to our attendees, speakers, exhibitors, sponsors and the team who made the convention possible.</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="#highlights" className="rounded-full bg-[#071b33] px-7 py-4 font-bold text-white">View Event Highlights</Link>
          <Link href="/ebbc2026/contact" className="rounded-full border border-[#071b33]/20 px-7 py-4 font-bold">Attendee support</Link>
        </div>
      </section>
      <section id="highlights" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-12 sm:px-8">
        <h2 className="font-serif text-4xl">The conversations behind the convention</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {themes.map(([title, description]) => (
            <article key={title} className="rounded-2xl border border-[#ead5db] bg-white p-7">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
        <figure className="mt-12 overflow-hidden rounded-2xl bg-[#071b33] text-white md:grid md:grid-cols-[3fr_2fr]">
          <Image width={1200} height={800} sizes="(min-width: 1152px) 660px, (min-width: 768px) 60vw, 100vw" src="/ebbc2026/convention-group.webp" alt="Four convention participants at the Salons Assured photo backdrop" className="h-auto w-full" />
          <figcaption className="self-center p-7 sm:p-10">
            <h2 className="font-serif text-4xl">Elevate 2026 in pictures</h2>
            <p className="mt-4 text-white/80">Photography by Gimel Communication</p>
            <a href="https://gimelcommunication68.pixieset.com/elevatebeautybusinessconvention2026/" className="mt-6 inline-flex rounded-full bg-[#e4afbc] px-6 py-3 font-bold text-[#071b33]">View the full photo gallery</a>
          </figcaption>
        </figure>
        <div className="mt-4 flex flex-wrap gap-6 font-bold underline underline-offset-4">
          <a href="https://www.instagram.com/salonsassured/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/salonsassuredkenya/" target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </section>
      <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl bg-[#071b33] p-8 text-white sm:p-12">
          <h2 className="font-serif text-4xl">Continue the work in your business.</h2>
          <p className="mt-5 max-w-2xl leading-8 text-white/75">Talk to SAK about recruitment, training, business systems, interior planning, website design or management support.</p>
          <Link href="/contact#enquiry" className="mt-7 inline-block rounded-full bg-[#d9a3af] px-7 py-4 font-bold text-[#071b33]">Book a Consultation</Link>
        </div>
      </section>
    </main>
  );
}
