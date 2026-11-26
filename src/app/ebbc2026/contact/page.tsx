import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Elevate 2026 Attendee Support | Certificates, Payments & Feedback",
  description: "Contact the SAK team about your Elevate 2026 certificate, existing booking, payment or event feedback.",
};
const enquiries = [
  ["Certificates", "Send the full name you want on your certificate, your booking phone number and the day you attended."],
  ["Payments & bookings", "Include your name, booking phone number, order number if available, and payment reference so the team can match your record."],
  ["Feedback", "Tell us what worked well and what you would improve for a future SAK event."],
];
export default function AttendeeSupportPage() {
  return (
    <main className="min-h-screen bg-[#f7f4f0] px-5 pb-24 pt-36 text-[#071b33]">
      <div className="mx-auto max-w-5xl">
        <Link href="/ebbc2026" className="font-bold underline underline-offset-4">Back to Elevate 2026</Link>
        <h1 className="mt-9 font-serif text-5xl sm:text-6xl">Attendee support</h1>
        <p className="mt-6 max-w-2xl leading-8 text-slate-600">Elevate 2026 has concluded. Our team can help with certificates, payment queries and feedback.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{enquiries.map(([title, text]) => (
          <section key={title} className="rounded-2xl border border-[#ead5db] bg-white p-6">
            <h2 className="text-xl font-bold">{title}</h2><p className="mt-4 leading-7 text-slate-600">{text}</p>
          </section>
        ))}</div>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="mailto:salonsassuredkenya@gmail.com?subject=Elevate%202026%20attendee%20support" className="rounded-full bg-[#071b33] px-7 py-4 font-bold text-white">Email the SAK team</a>
          <a href="https://wa.me/254715500268" className="rounded-full bg-[#d9a3af] px-7 py-4 font-bold">Contact via WhatsApp</a>
          <a href="tel:+254706551028" className="rounded-full border border-[#071b33]/20 px-7 py-4 font-bold">Call 0706 551 028</a>
        </div>
      </div>
    </main>
  );
}
