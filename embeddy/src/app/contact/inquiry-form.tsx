"use client"

import { useActionState } from "react"
import type { InquiryState } from "./actions"

type InquiryAction = (previous: InquiryState, form: FormData) => Promise<InquiryState>
const initial: InquiryState = { status: "idle", message: "" }

export function InquiryForm({ action }: { action: InquiryAction }) {
  const [state, submit, pending] = useActionState(action, initial)

  return (
    <div>
      {state.message && <p className="form-status" role="status">{state.message}</p>}
      {state.status !== "sent" && (
        <form action={submit} className="site-form">
          <label htmlFor="inquiry-name">Name</label>
          <input id="inquiry-name" name="name" autoComplete="name" maxLength={100} required defaultValue={state.values?.name} readOnly={state.status === "saved"} />
          <label htmlFor="inquiry-email">Email</label>
          <input id="inquiry-email" type="email" name="email" autoComplete="email" maxLength={254} required defaultValue={state.values?.email} readOnly={state.status === "saved"} />
          <label htmlFor="inquiry-message">How can we help?</label>
          <textarea id="inquiry-message" name="message" rows={6} minLength={10} maxLength={4000} required defaultValue={state.values?.message} readOnly={state.status === "saved"} />
          <div hidden>
            <label htmlFor="inquiry-website">Leave blank</label>
            <input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" className="primary" disabled={pending}>
            {pending ? "Sending…" : state.status === "saved" ? "Retry notification" : "Send inquiry"}
          </button>
        </form>
      )}
    </div>
  )
}
