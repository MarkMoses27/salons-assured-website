import nodemailer from "nodemailer";
import { areas, roles } from "../areas";

export async function POST(request: Request) {
  const back = (status: string) => Response.redirect(new URL("/business-consultants?status=" + status + "#apply", request.url), 303);
  try {
    if (request.headers.get("origin") !== new URL(request.url).origin) return back("invalid");
    const data = await request.formData();
    const read = (key: string) => String(data.get(key) || "").trim();
    const selected = areas.filter(area => data.getAll("area").includes(area));
    const email = read("email");
    const name = read("name");
    const phone = read("phone");
    const evidence: string[] = [];
    for (const title of selected) {
      const i = areas.indexOf(title);
      const strength = read("strength-" + i);
      const example = read("example-" + i);
      if (!roles[i].skills.some(skill => skill.name === strength) || !example || example.length > 1500) {
        return back("invalid");
      }
      evidence.push([title, "Strongest skill: " + strength, "Example and result: " + example].join("\n"));
    }
    if (read("website") || !selected.length || !name || name.length > 120 || !phone || phone.length > 32 ||
        email.length > 254 ||
        !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) return back("invalid");

    const cv = data.get("cv");
    const attachments = [];
    if (cv instanceof File && cv.size) {
      if (cv.size > 3000000 || await cv.slice(0,5).text() !== "%PDF-") return back("invalid");
      attachments.push({ filename: "CV.pdf", content: Buffer.from(await cv.arrayBuffer()), contentType: "application/pdf" });
    }
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM } = process.env;
    const port = Number(SMTP_PORT || 587);
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return back("error");
    const mail = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465, requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    const result = await mail.sendMail({
      from: EMAIL_FROM || SMTP_USER,
      to: "salonsassuredkenya@gmail.com",
      replyTo: email,
      subject: "Application: " + selected.join(", ") + " - " + name.replace(/[\r\n]/g, " "),
      text: [name, email, phone, ...evidence].join("\n\n"),
      attachments,
    });
    return back(result.accepted.length ? "sent" : "error");
  } catch {
    return back("error");
  }
}
