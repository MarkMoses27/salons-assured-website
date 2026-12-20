import { roles } from "./areas";
import Strengths from "./Strengths";

export const metadata = {
  title: "Consultants, Managers & Trainers | Salons Assured Kenya",
  description: "Help salon, barbershop and spa owners grow. Apply to join Salons Assured Kenya.",
  alternates: { canonical: "https://www.salonsassured.com/business-consultants" },
};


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
          <p className="mb-5">Open a position to see its responsibilities. You can apply for one or more roles and highlight your speciality in each.</p>
          <div className="divide-y divide-[#dec4ca] border-y border-[#dec4ca]">
            {roles.map(({ title, skills }) => (
              <details key={title} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-5 font-bold">
                  {title}<span aria-hidden="true" className="text-xl text-[#89445a] group-open:rotate-45">+</span>
                </summary>
                <ul className="grid gap-4 pb-5">
                  {skills.map(({ name, duty }) => (
                    <li key={name}><strong>{name}</strong><p className="mt-1 leading-6 text-slate-700">{duty}</p></li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
        <section id="apply" className="mt-8 scroll-mt-32 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          {status === "sent" ? <p role="status">Thank you. Your application has been sent to Salons Assured Kenya.</p> :
          <form action="/business-consultants/apply" method="post" encType="multipart/form-data" className="grid gap-5 font-semibold">
            <h2 className="text-2xl font-bold">Job application</h2>
            {status && <p role="alert" className="text-red-800">{status === "invalid" ? "Please select at least one position, identify your strongest skill and give an example for each position and check that your CV is a PDF under 3 MB." : "We couldn’t send your application. Please try again later."}</p>}
            <Strengths />
            <input name="website" hidden tabIndex={-1} autoComplete="off" />
            <label>Full name<input className={field} name="name" required maxLength={120} autoComplete="name" /></label>
            <label>Email<input className={field} name="email" required type="email" maxLength={254} autoComplete="email" /></label>
            <label>Phone<input className={field} name="phone" required type="tel" maxLength={32} autoComplete="tel" /></label>
            <label>CV (optional, PDF up to 3 MB)<input className={field} name="cv" type="file" accept=".pdf,application/pdf" /></label>
            <button className="rounded-full bg-[#071b33] p-4 text-white" type="submit">Submit application</button>
          </form>}
        </section>
      </div>
    </main>
  );
}
