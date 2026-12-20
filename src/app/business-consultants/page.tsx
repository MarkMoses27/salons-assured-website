import { areas } from "./areas";

export const metadata = {
  title: "Consultants, Managers & Trainers | Salons Assured Kenya",
  description: "Help salon, barbershop and spa owners grow. Apply to join Salons Assured Kenya.",
  alternates: { canonical: "https://www.salonsassured.com/business-consultants" },
};

const services = [
  "Help owners keep accurate accounts, plan cash flow and track profitability by service. Advise them on tax management.",
  "Manage staff schedules, stock and daily workflows across the business.",
  "Develop partnerships, grow bookings and help teams meet sales targets.",
  "Plan marketing campaigns and measure which channels bring in new and returning clients.",
  "Coach teams on personalised service, from the first enquiry to follow-up after a visit.",
  "Train owners and staff in professional communication, leadership and team management.",
  "Demonstrate practical techniques and coach practitioners in your hair, beauty or spa speciality.",
  "Advise owners on recruitment, staff onboarding, employee relations and performance reviews.",
];

const field = "mt-2 block w-full rounded-xl border border-[#dec4ca] bg-white p-3 font-normal";

export default async function Vacancy({ searchParams }: {
  searchParams: Promise<{ status?: string }>
}) {
  const { status } = await searchParams;
  return (
    <main className="min-h-screen bg-[#fcf5f6] px-5 pb-20 pt-16 text-[#071b33]">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-[#89445a]">Salons Assured Kenya · We’re hiring</p>
        <h1 className="my-4 text-4xl font-semibold sm:text-6xl" style={{fontFamily:"var(--font-display), Georgia, serif"}}>Consultants, Managers & Trainers</h1>
        <p className="max-w-2xl text-lg leading-8">Help salon, barbershop and spa owners grow. We’re recruiting consultants, managers and trainers to work with owners and their teams.</p>
        {status !== "sent" && <a href="#apply" className="mt-6 inline-block rounded-full bg-[#071b33] px-7 py-3 font-bold text-white">Apply now ↓</a>}
        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-bold">Open positions</h2>
          <dl className="divide-y divide-[#dec4ca] border-y border-[#dec4ca]">
            {areas.map((area, index) => (
              <div key={area} className="grid gap-1 py-4 sm:grid-cols-[2fr_3fr] sm:gap-6">
                <dt className="font-bold">{area}</dt>
                <dd className="leading-6 text-slate-700">{services[index]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="apply" className="mt-8 scroll-mt-32 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          {status === "sent" ? <p role="status">Thank you. Your application has been sent to Salons Assured Kenya.</p> :
          <form action="/business-consultants/apply" method="post" encType="multipart/form-data" className="grid gap-5 font-semibold">
            <h2 className="text-2xl font-bold">Job application</h2>
            {status && <p role="alert" className="text-red-800">{status === "invalid" ? "Please select at least one position, complete all required fields and check that your CV is a PDF under 3 MB." : "We couldn’t send your application. Please try again later."}</p>}
            <fieldset>
              <legend className="mb-2 text-lg">Which positions are you applying for?</legend>
              <p className="mb-4 font-normal">Select one or more positions that match your experience.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {areas.map(area => <label key={area} className="flex items-start gap-3"><input type="checkbox" name="area" value={area} className="mt-1 size-4 shrink-0 accent-[#89445a]" />{area}</label>)}
              </div>
            </fieldset>
            <input name="website" hidden tabIndex={-1} autoComplete="off" />
            <label>Full name<input className={field} name="name" required maxLength={120} autoComplete="name" /></label>
            <label>Email<input className={field} name="email" required type="email" maxLength={254} autoComplete="email" /></label>
            <label>Phone<input className={field} name="phone" required type="tel" maxLength={32} autoComplete="tel" /></label>
            <label>Relevant experience<span className="mt-1 block text-sm font-normal">Give an example of a project you managed, a client you advised or a team you trained. What changed as a result?</span><textarea className={field} name="experience" required rows={4} maxLength={4000} /></label>
            <label>CV (optional, PDF up to 3 MB)<input className={field} name="cv" type="file" accept=".pdf,application/pdf" /></label>
            <button className="rounded-full bg-[#071b33] p-4 text-white" type="submit">Submit application</button>
          </form>}
        </section>
      </div>
    </main>
  );
}
