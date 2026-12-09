import { InputHTMLAttributes, ReactNode } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: ReactNode;
};

export function FormField({ label, hint, className = "", id, ...props }: FormFieldProps) {
  const fieldId = id ?? props.name;

  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
        {label}
      </span>
      <input
        id={fieldId}
        className={`h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent ${className}`}
        {...props}
      />
      {hint}
    </label>
  );
}
