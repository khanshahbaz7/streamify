import { cn } from "../../lib/utils";

const variants = {
  neutral: "bg-surface-secondary text-content-secondary",
  accent: "bg-accent-soft text-accent-strong",
  success: "bg-success/10 text-success-strong",
  warning: "bg-warning/10 text-warning",
  danger: "bg-danger/10 text-danger-strong",
  outline: "border border-border text-content-secondary",
};

export const Badge = ({ variant = "neutral", size = "md", className, children }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1 rounded-full font-medium",
      size === "sm" ? "px-2 py-0.5 text-micro" : "px-2.5 py-1 text-caption",
      variants[variant],
      className,
    )}
  >
    {children}
  </span>
);

export default Badge;
