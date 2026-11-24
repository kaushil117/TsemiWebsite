import { randomUUID } from "node:crypto"
import type { Metadata } from "next"
import { supportTopics } from "@/content/support"
import { submitInquiry } from "./actions"
import { InquiryForm } from "./inquiry-form"

export const metadata: Metadata = { title: "Contact" }
export const dynamic = "force-dynamic"

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>
}) {
  const { topic } = await searchParams
  const supportTopic = supportTopics.find((option) => option.id === topic)
  return (
    <main id="main" className="shell index">
      <h1>Contact Embeddy</h1>
      <p className="intro">Send us a question about hardware, software or your next IoT project.</p>
      {supportTopic && <p className="mt-4 font-semibold text-primary">Topic: {supportTopic.label}</p>}
      <InquiryForm action={submitInquiry.bind(null, randomUUID(), supportTopic?.label)} />
    </main>
  )
}
