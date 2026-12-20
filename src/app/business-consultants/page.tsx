import { areas } from "./areas";

export const metadata = {
  title: "Business Consultants | Salons Assured Kenya",
  description: "Help salon, barbershop and spa owners grow. Apply to join Salons Assured Kenya.",
  alternates: { canonical: "https://www.salonsassured.com/business-consultants" },
};

const field = "mt-2 block w-full rounded-xl border border-[#dec4ca] bg-white p-3 font-normal";

export default async function Vacancy({ searchParams }: {
  searchParams: Promise<{ status?: string }>
}) {
  const { status } = await searchParams;
  return (
    <main className="min-h-screen bg-[#fcf5f6] px-5 pb-20 pt-36 text-[#071b33]">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-[#89445a]">Salons Assured Kenya · We’re hiring</p>
        <h1 className="my-4 text-5xl font-semibold sm:text-7xl" style={{fontFamily:"var(--font-display), Georgia, serif"}}>Business Consultants</h1>
        <p className="text-xl">Help salon, barbershop and spa owners grow.</p>
        <section id="apply" className="mt-8 scroll-mt-32 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          {status === "sent" ? <p role="status">Thank you. Your Business Consultant application has been sent to Salons Assured Kenya.</p> :
          <form action="/business-consultants/apply" method="post" encType="multipart/form-data" className="grid gap-5 font-semibold">
            {status && <p role="alert" className="text-red-800">Application not sent. Check your details and PDF size, or email your application directly using the address below.</p>}
            <fieldset>
              <legend className="mb-2 text-xl">Areas of expertise</legend>
              <p className="mb-4 font-normal">Select one or more areas that match your experience.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {areas.map(area => <label key={area} className="flex items-start gap-3"><input type="checkbox" name="area" value={area} className="mt-1 size-4 shrink-0 accent-[#89445a]" />{area}</label>)}
              </div>
            </fieldset>
            <input name="website" hidden tabIndex={-1} autoComplete="off" />
            <label>Full name<input className={field} name="name" required maxLength={120} autoComplete="name" /></label>
            <label>Email<input className={field} name="email" required type="email" maxLength={254} autoComplete="email" /></label>
            <label>Phone<input className={field} name="phone" required type="tel" maxLength={32} autoComplete="tel" /></label>
            <label>Tell us about your experience<textarea className={field} name="experience" required rows={4} maxLength={4000} /></label>
            <label>CV (optional, PDF up to 3 MB)<input className={field} name="cv" type="file" accept=".pdf,application/pdf" /></label>
            <button className="rounded-full bg-[#071b33] p-4 text-white" type="submit">Submit application</button>
          </form>}
          <p className="mt-6 break-words">Recruitment email · <a className="underline" href="mailto:salonsassuredkenya@gmail.com?subject=Business%20Consultant%20Application">salonsassuredkenya@gmail.com</a></p>
        </section>
      </div>
    </main>
  );
}
