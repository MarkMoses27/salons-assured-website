import Link from "next/link";

export default function EBBCRegistrationClosed() {
  return (
    <main className="min-h-[70vh] bg-[#f7f4f0] px-5 pb-20 pt-40 text-[#071b33]">
      <section className="mx-auto max-w-2xl rounded-3xl border border-[#ead5db] bg-white p-8 sm:p-12">
        <p className="text-xs font-bold uppercase tracking-widest text-[#935467]">Elevate 2026 · 17–18 November</p>
        <h1 className="mt-6 font-serif text-4xl sm:text-5xl">Registration has closed.</h1>
        <p className="mt-6 leading-8 text-slate-600">The convention has concluded. For an existing booking, certificate enquiry or payment query, please contact the SAK team.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/ebbc2026" className="rounded-full bg-[#071b33] px-6 py-4 font-bold text-white">View Event Highlights</Link>
          <Link href="/ebbc2026/contact" className="rounded-full border border-[#071b33]/20 px-6 py-4 font-bold">Attendee support</Link>
        </div>
      </section>
    </main>
  );
}
