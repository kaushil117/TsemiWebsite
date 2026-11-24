import { randomUUID } from "node:crypto"
import type { Metadata } from "next"
import { submitInquiry } from "./actions"
import { InquiryForm } from "./inquiry-form"

export const metadata: Metadata = { title: "Contact" }
export const dynamic = "force-dynamic"

export default function ContactPage() {
  return (
    <main id="main" className="shell index">
      <h1>Contact Embeddy</h1>
      <p className="intro">Send us a question about hardware, software or your next IoT project.</p>
      <InquiryForm action={submitInquiry.bind(null, randomUUID())} />
    </main>
  )
}
