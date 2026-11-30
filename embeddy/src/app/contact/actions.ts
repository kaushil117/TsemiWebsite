"use server"

import { Resend } from "resend"
import { brandName } from "@/content/brand"
import { getDatabase } from "@/lib/db"

export type InquiryState = {
  status: "idle" | "error" | "saved" | "sent"
  message: string
  values?: { name: string; email: string; message: string; company?: string; jobTitle?: string; region?: string }
}

function readField(form: FormData, name: string, max: number) {
  const value = form.get(name)
  return typeof value === "string" ? value.slice(0, max + 1).trim() : ""
}

export async function submitInquiry(
  id: string,
  topic: string | undefined,
  _previous: InquiryState,
  form: FormData,
): Promise<InquiryState> {
  if (form.get("website")) return { status: "sent", message: "Your inquiry was received." }

  const name = readField(form, "name", 100)
  const email = readField(form, "email", 254)
  const message = readField(form, "message", 4000)
  const company = readField(form, "company", 120)
  const jobTitle = readField(form, "jobTitle", 120)
  const region = readField(form, "region", 120)
  const values = { name, email, message, company, jobTitle, region }
  if ([company, jobTitle, region].some((value) => value.length > 120)) {
    return { status: "error", message: "Company, job title and country or region must be 120 characters or fewer.", values }
  }
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id) ||
    !name || name.length > 100 || email.length > 254 ||
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
    message.length < 10 || message.length > 4000
  ) {
    return { status: "error", message: "Enter your name, a valid email address and a message of 10–4,000 characters.", values }
  }

  const context = [
    topic && `Topic: ${topic}`,
    company && `Company: ${company}`,
    jobTitle && `Job title: ${jobTitle}`,
    region && `Country or region: ${region}`,
  ].filter(Boolean).join("\n")
  const recordedMessage = context ? `${context}\n\n${message}` : message
  const sent: InquiryState = { status: "sent", message: "Your inquiry was received." }
  let saved = false
  try {
    const db = getDatabase()
    await db.inquiry.createMany({ data: { id, name, email, message: recordedMessage }, skipDuplicates: true })
    const inquiry = await db.inquiry.findUniqueOrThrow({ where: { id } })
    if (inquiry.name !== name || inquiry.email !== email || inquiry.message !== recordedMessage) {
      return { status: "error", message: "Reload the page to send a new inquiry.", values }
    }

    saved = true
    if (inquiry.notificationId) return sent

    const { RESEND_API_KEY, INQUIRY_FROM, INQUIRY_TO } = process.env
    if (!RESEND_API_KEY || !INQUIRY_FROM || !INQUIRY_TO) {
      throw new Error("Inquiry email settings are missing")
    }

    const { data, error } = await new Resend(RESEND_API_KEY).emails.send(
      {
        from: INQUIRY_FROM,
        to: INQUIRY_TO,
        replyTo: inquiry.email,
        subject: `New ${brandName} inquiry`,
        text: `Name: ${inquiry.name}\nEmail: ${inquiry.email}\n\n${inquiry.message}`,
      },
      { idempotencyKey: `inquiry/${id}` },
    )
    if (error || !data) throw new Error("Resend did not accept the email")

    await db.inquiry.update({ where: { id }, data: { notificationId: data.id } })
    return sent
  } catch {
    console.error(saved ? "Inquiry notification failed." : "Inquiry could not be saved.")
    return saved
      ? { status: "saved", message: "Your inquiry was saved. The email notification is pending. You can retry below.", values }
      : { status: "error", message: "We couldn’t save your inquiry. Please try again.", values }
  }
}
