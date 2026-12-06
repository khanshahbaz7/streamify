import { useId, useState } from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { cn } from "../../lib/utils";

const control =
  "w-full rounded-md border bg-surface px-3 text-body text-content placeholder:text-content-secondary/70 transition-colors duration-fast focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-60";

export const Input = ({ className, invalid, ...props }) => (
  <input
    className={cn(
      control,
      "h-9",
      invalid ? "border-danger" : "border-border",
      className,
    )}
    aria-invalid={invalid || undefined}
    {...props}
  />
);

export const Textarea = ({ className, invalid, rows = 4, ...props }) => (
  <textarea
    rows={rows}
    className={cn(
      control,
      "resize-none py-2",
      invalid ? "border-danger" : "border-border",
      className,
    )}
    aria-invalid={invalid || undefined}
    {...props}
  />
);

export const Select = ({ className, invalid, children, ...props }) => (
  <div className="relative">
    <select
      className={cn(
        control,
        "h-9 appearance-none pr-9",
        invalid ? "border-danger" : "border-border",
        className,
      )}
      aria-invalid={invalid || undefined}
      {...props}
    >
      {children}
    </select>
    <ChevronDown
      className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-content-secondary"
      aria-hidden="true"
    />
  </div>
);

export const PasswordInput = ({ className, invalid, ...props }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input
        type={visible ? "text" : "password"}
        invalid={invalid}
        className={cn("pr-10", className)}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded text-content-secondary transition-colors hover:bg-surface-secondary hover:text-content"
        aria-label={visible ? "Hide password" : "Show password"}
        tabIndex={-1}
      >
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
};

export const Field = ({ label, hint, error, htmlFor, children, className }) => {
  const generatedId = useId();
  const id = htmlFor || generatedId;
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label
          htmlFor={id}
          className="block text-caption font-medium text-content"
        >
          {label}
        </label>
      )}
      {children
        ? typeof children === "function"
          ? children(id)
          : children
        : null}
      {hint && !error && (
        <p className="text-caption text-content-secondary">{hint}</p>
      )}
      {error && <p className="text-caption text-danger-strong">{error}</p>}
    </div>
  );
};

export const FormError = ({ children }) =>
  children ? (
    <div
      role="alert"
      className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-caption text-danger-strong"
    >
      {children}
    </div>
  ) : null;
