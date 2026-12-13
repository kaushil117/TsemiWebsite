import { randomUUID } from "node:crypto"
import type { Metadata } from "next"
import { companyProfile } from "@/content/company"
import { brandName } from "@/content/brand"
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
    <main id="main" className="shell index contact-page">
      <div>
        <h1>Contact {brandName}</h1>
        <p className="intro">Send us a question about hardware, software or your next IoT project.</p>
        <a className="section-link" href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a>
        <p className="text-muted-foreground">{companyProfile.locations}</p>
        {supportTopic && <p className="mt-4 font-semibold text-primary">Topic: {supportTopic.label}</p>}
      </div>
      <div className="index-panel">
        <InquiryForm action={submitInquiry.bind(null, randomUUID(), supportTopic?.label)} />
      </div>
    </main>
  )
}
