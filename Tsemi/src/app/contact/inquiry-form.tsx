"use client"

import { useActionState } from "react"
import type { InquiryState } from "./actions"

type InquiryAction = (previous: InquiryState, form: FormData) => Promise<InquiryState>
const initial: InquiryState = { status: "idle", message: "" }

const fields = [
  { name: "name", label: "Name*", autoComplete: "name", maxLength: 100, required: true },
  { name: "email", label: "Email*", autoComplete: "email", maxLength: 254, required: true },
  { name: "company", label: "Company*", autoComplete: "organization", maxLength: 120, required: true },
  { name: "jobTitle", label: "Job title*", autoComplete: "organization-title", maxLength: 120, required: true },
  { name: "region", label: "Country or region*", autoComplete: "country-name", maxLength: 120, required: true },
] as const

export function InquiryForm({ action, projectDetails = false }: {
  action: InquiryAction
  projectDetails?: boolean
}) {
  const [state, submit, pending] = useActionState(action, initial)
  const saved = state.status === "saved"

  return (
    <div>
      {state.message && <p className="form-status mb-4" role="status">{state.message}</p>}
      {state.status !== "sent" && (
        <form action={submit} className={`site-form ${projectDetails ? "my-0! max-w-none! sm:grid-cols-2" : ""}`}>
          {(projectDetails ? fields : fields.slice(0, 2)).map((field) => (
            <div key={field.name}>
              <label htmlFor={`inquiry-${field.name}`} className="mb-1.5 block">
                {projectDetails && field.name === "email" ? "Work email" : field.label}
                {!field.required && <span className="ml-1 text-sm font-normal text-muted-foreground">(optional)</span>}
              </label>
              <input
                id={`inquiry-${field.name}`}
                name={field.name}
                type={field.name === "email" ? "email" : "text"}
                autoComplete={field.autoComplete}
                maxLength={field.maxLength}
                required={field.required}
                defaultValue={state.values?.[field.name]}
                readOnly={saved}
              />
            </div>
          ))}
          <div className={projectDetails ? "sm:col-span-2" : undefined}>
            <label htmlFor="inquiry-message" className="mb-1.5 block">How can we help?</label>
            <textarea id="inquiry-message" name="message" rows={6} minLength={10} maxLength={4000} required defaultValue={state.values?.message} readOnly={saved} />
          </div>
          <div hidden>
            <label htmlFor="inquiry-website">Leave blank</label>
            <input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {projectDetails && <p className="text-sm text-muted-foreground sm:col-span-2">We use these details to respond to your inquiry.</p>}
          <button type="submit" className="primary min-h-11" disabled={pending}>
            {pending ? "Sending…" : saved ? "Retry notification" : "Send inquiry"}
          </button>
        </form>
      )}
    </div>
  )
}
