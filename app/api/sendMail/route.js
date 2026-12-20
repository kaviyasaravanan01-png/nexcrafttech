import { sendInquiryMail, isMailConfigured } from "@/lib/mailer";

const LABELS = {
  ai: "AI & Automation",
  automation: "Automation",
  web: "Website",
  seo: "SEO",
  product: "Product Studio",
  data: "Data Engineering",
  training: "Training / Course enquiry",
  internship: "Internship / Internal project",
  other: "Other",
};

function str(v, max = 2000) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const company = str(body.company, 200);
  const service = str(body.service, 40);
  const budget = str(body.budget, 40);
  const message = str(body.message);

  if (!name || !email || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ success: false, error: "Name and a valid email are required" }, { status: 400 });
  }

  if (!isMailConfigured()) {
    console.error("sendMail: GMAIL_USER / GMAIL_APP_PASSWORD are not set");
    return Response.json({ success: false, error: "Mail is not configured" }, { status: 500 });
  }

  try {
    await sendInquiryMail({
      subject: `New Inquiry from ${name}`,
      replyTo: email,
      lines: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "—"}`,
        `Service: ${LABELS[service] || service || "—"}`,
        `Budget: ${budget || "—"}`,
        `Message: ${message || "—"}`,
      ],
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error("sendMail failed:", error.message);
    return Response.json({ success: false, error: "Could not send email" }, { status: 500 });
  }
}
