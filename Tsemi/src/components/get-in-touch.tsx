import { randomUUID } from "node:crypto"
import { InquiryForm } from "@/app/contact/inquiry-form"
import { submitInquiry } from "@/app/contact/actions"
import { companyProfile } from "@/content/company"

export function GetInTouch() {
  return (
    <section id="get-in-touch" aria-labelledby="get-in-touch-title" className="border-t border-border bg-secondary py-12 sm:py-16">
      <div className="shell grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:gap-16">
        <div data-story-reveal="heading" className="lg:pt-4">
          <h2 id="get-in-touch-title" className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="mt-4 max-w-[42ch] text-lg text-secondary-foreground">
            Tell us what you’re building. Include the target application and any connectivity, compute or power requirements you already know.
          </p>
          <a className="section-link" href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a>
        </div>
        <div data-story-reveal="content" className="rounded-md border border-border bg-card p-5 sm:p-8">
          <InquiryForm action={submitInquiry.bind(null, randomUUID(), undefined)} projectDetails />
        </div>
      </div>
    </section>
  )
}
