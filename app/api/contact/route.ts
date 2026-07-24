import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { brand } from "@/lib/data";

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  company: z.string().optional(),
  website: z.string().optional(),
  service: z.string().min(1),
  message: z.string().min(12)
});

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = schema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const data = parsed.data;
  const html = `
    <h2>New sumeXsa inquiry</h2>
    <p><strong>Name:</strong> ${data.fullName}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Company:</strong> ${data.company || "N/A"}</p>
    <p><strong>Website:</strong> ${data.website || "N/A"}</p>
    <p><strong>Service:</strong> ${data.service}</p>
    <p><strong>Message:</strong> ${data.message}</p>
  `;

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_TO || brand.email,
      subject: `New sumeXsa inquiry: ${data.service}`,
      replyTo: data.email,
      html
    });
  }

  return NextResponse.json({ ok: true });
}
