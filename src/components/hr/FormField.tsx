import { InputHTMLAttributes, ReactNode } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: ReactNode;
  error?: string;
};

export function FormField({
  label,
  hint,
  error,
  className = "",
  id,
  ...props
}: FormFieldProps) {
  const fieldId = id ?? props.name;

  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
        {label}
      </span>
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        className={`h-10 w-full rounded-[4px] border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent disabled:cursor-not-allowed disabled:bg-[#f7f7f7] ${
          error ? "border-[#e3b2aa]" : "border-card-border"
        } ${className}`}
        {...props}
      />
      {error ? (
        <span className="mt-1 block text-[12px] text-[#b42318]">{error}</span>
      ) : (
        hint
      )}
    </label>
  );
}
