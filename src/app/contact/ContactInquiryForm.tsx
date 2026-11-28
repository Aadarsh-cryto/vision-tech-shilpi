"use client";

import { useActionState } from "react";
import { submitInquiry } from "./actions";
import { EMPTY_STATE } from "./state";

function SubmitButton({ isPending }: { isPending: boolean }) {
  return (
    <button className="button contact-submit" disabled={isPending} type="submit">
      {isPending ? (
        <>
          <span aria-hidden="true" className="contact-spinner" />
          Sending enquiry…
        </>
      ) : (
        <>
          Send enquiry <span aria-hidden="true">↗</span>
        </>
      )}
    </button>
  );
}

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  type?: string;
  error?: string;
};

function Field({ id, label, required, hint, type = "text", error }: FieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label}
        {required && <span aria-hidden="true" className="form-required">*</span>}
        {hint && <span className="form-hint">{hint}</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        className={`form-input${error ? " form-input--error" : ""}`}
        aria-invalid={error ? "true" : "false"}
        aria-required={required ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactInquiryForm({ sent, error }: { sent: boolean; error?: string }) {
  const [state, formAction, isPending] = useActionState(submitInquiry, EMPTY_STATE);
  const fieldErrors = (state?.errors as Record<string, string> | undefined) ?? {};
  const formError = state?.message;

  return (
    <>
      {sent && (
        <p className="form-success contact-form-status" role="status" aria-live="polite">
          Your enquiry has been received and saved for our team to review.
        </p>
      )}
      {error === "limit" && (
        <p className="form-error contact-form-status" role="alert" aria-live="assertive">
          Please wait a little before sending another enquiry.
        </p>
      )}
      {error === "service" && (
        <p className="form-error contact-form-status" role="alert" aria-live="assertive">
          We couldn’t save your enquiry. Please try again later or contact us directly.
        </p>
      )}
      {error === "invalid" && (
        <p className="form-error contact-form-status" role="alert" aria-live="assertive">
          Please check your name, work email, project details, and consent before sending.
        </p>
      )}
      {!sent && formError && (
        <p className="form-error contact-form-status" role="alert" aria-live="assertive">
          {formError}
        </p>
      )}
      <form action={formAction} className="contact-form" noValidate>
        <div className="form-grid">
          <Field id="name" label="Full name" required hint="2–100 characters" error={fieldErrors.name} />
          <Field
            id="email"
            label="Work email"
            required
            hint="We’ll only use this to respond to your enquiry"
            type="email"
            error={fieldErrors.email}
          />
          <Field id="phone" label="Phone number" hint="Optional" type="tel" error={fieldErrors.phone} />
          <div className="form-field form-wide">
            <label htmlFor="service" className="form-label">
              Solution of interest
              <span aria-hidden="true" className="form-required">*</span>
            </label>
            <select
              id="service"
              name="service"
              defaultValue=""
              className={`form-select${fieldErrors.service ? " form-input--error" : ""}`}
              aria-invalid={fieldErrors.service ? "true" : "false"}
              aria-describedby={fieldErrors.service ? "service-error" : undefined}
            >
              <option value="">Choose a solution</option>
              <option>Interactive Plot Layouts</option>
              <option>Immersive 3D Views</option>
              <option>Real Estate Websites</option>
              <option>Smart CRM Dashboard</option>
              <option>WhatsApp Smart Bot</option>
            </select>
            {fieldErrors.service && (
              <p id="service-error" className="form-error" role="alert">{fieldErrors.service}</p>
            )}
          </div>
          <div className="form-field form-wide">
            <label htmlFor="message" className="form-label">
              Project details
              <span aria-hidden="true" className="form-required">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              defaultValue=""
              minLength={10}
              maxLength={5000}
              rows={6}
              className={`form-textarea${fieldErrors.message ? " form-input--error" : ""}`}
              aria-invalid={fieldErrors.message ? "true" : "false"}
              aria-describedby={fieldErrors.message ? "message-error" : undefined}
              placeholder="Tell us about your property project, timeline, and goals."
            />
            {fieldErrors.message && (
              <p id="message-error" className="form-error" role="alert">{fieldErrors.message}</p>
            )}
          </div>
          <label className="honeypot" aria-hidden="true">
            Leave this field empty
            <input autoComplete="off" name="website" tabIndex={-1} />
          </label>
          <label className="consent form-wide">
            <input id="consent" name="consent" type="checkbox" required className="form-checkbox" aria-required="true" />
            <span>
              I agree that Vision Tech Shilpi may use my details to respond to this enquiry.
            </span>
            {fieldErrors.consent && (
              <p className="form-error" role="alert">{fieldErrors.consent}</p>
            )}
          </label>
          <SubmitButton isPending={isPending} />
        </div>
      </form>
    </>
  );
}
