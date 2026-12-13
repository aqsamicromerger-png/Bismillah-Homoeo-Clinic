import { useId, type ComponentProps, type ReactNode } from "react";
import { AlertCircle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const controlBase =
  "w-full rounded-xl border bg-white px-4 text-ink-900 placeholder:text-ink-300 transition-colors duration-200 focus:border-forest-600 focus:ring-4 focus:ring-sage-200/70 focus:outline-none disabled:bg-sage-50 aria-invalid:border-red-700/60 aria-invalid:focus:ring-red-100";

const borderDefault = "border-sage-200 hover:border-sage-300";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlBase, borderDefault, "h-12", className)} {...props} />;
}

export function Textarea({ className, rows = 4, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      rows={rows}
      className={cn(controlBase, borderDefault, "min-h-28 resize-y py-3", className)}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(controlBase, borderDefault, "h-12 appearance-none pe-10", className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="text-ink-500 pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2"
      />
    </div>
  );
}

interface FieldRenderProps {
  id: string;
  "aria-invalid": boolean | undefined;
  "aria-describedby": string | undefined;
  "aria-required": boolean | undefined;
}

interface FormFieldProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  /** Render prop receives the id and ARIA attributes to spread onto the control. */
  children: (field: FieldRenderProps) => ReactNode;
}

/** Label, hint and error message wired to the control for screen readers. */
export function FormField({ label, hint, error, required, className, children }: FormFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-forest-900 text-sm font-semibold">
        {label}
        {required ? (
          <span className="text-gold-700 ms-1" aria-hidden>
            *
          </span>
        ) : (
          <span className="text-ink-500 ms-2 text-xs font-medium">(optional)</span>
        )}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
        "aria-required": required || undefined,
      })}
      {hint && !error ? (
        <p id={hintId} className="text-ink-500 text-sm">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="flex items-center gap-1.5 text-sm text-red-800">
          <AlertCircle aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
