import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  feedbackToasts,
  validationErrorFields,
} from "@/data/employee-validation";

const toastToneStyles = {
  success: "border-[#c8e6c9] bg-[#e8f5e9] text-[#1b5e20]",
  error: "border-[#efcfc9] bg-[#f8e3e0] text-[#b42318]",
  neutral: "border-card-border bg-[#f0efea] text-[#444]",
} as const;

export function ValidationFeedbackView() {
  return (
    <>
      <TopBar page="Validation" />
      <PageHeading title="Validation and Feedback" />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Validation errors
          </h2>

          <div className="mt-4 space-y-3.5">
            {validationErrorFields.map((field) => (
              <label key={field.id} className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                  {field.label}
                </span>
                <input
                  className="h-10 w-full rounded-[4px] border border-[#b91c1c] bg-white px-3 text-[13px] text-[#1a1a1a] outline-none placeholder:text-muted-light"
                  defaultValue={field.value}
                  placeholder={field.placeholder || undefined}
                  readOnly
                />
                <span className="mt-1.5 block text-[12px] text-[#b91c1c]">
                  {field.error}
                </span>
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Toasts</h2>
          <div className="mt-4 space-y-2.5">
            {feedbackToasts.map((toast) => (
              <div
                key={toast.id}
                className={`flex items-center justify-between gap-3 rounded-[4px] border px-3.5 py-3 text-[13px] ${toastToneStyles[toast.tone]}`}
              >
                <p className="min-w-0 font-medium leading-snug">{toast.message}</p>
                {"action" in toast && toast.action ? (
                  <button
                    type="button"
                    className="inline-flex h-8 shrink-0 items-center justify-center rounded-[4px] bg-accent px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
                  >
                    {toast.action}
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
