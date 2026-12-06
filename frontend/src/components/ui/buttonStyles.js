import { cn } from "../../lib/utils";

export const buttonBase =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

export const buttonVariants = {
  primary:
    "bg-accent text-accent-contrast hover:bg-accent-hover active:bg-accent-hover",
  secondary:
    "bg-surface-secondary text-content hover:bg-border/70 active:bg-border",
  outline:
    "border border-border bg-surface text-content hover:bg-surface-secondary",
  ghost: "text-content-secondary hover:bg-surface-secondary hover:text-content",
  danger: "bg-danger text-white hover:bg-danger-hover active:bg-danger-hover",
  success: "bg-success text-white hover:opacity-90",
  link: "text-accent-strong underline-offset-4 hover:underline",
};

export const buttonSizes = {
  sm: "h-8 px-3 text-caption",
  md: "h-9 px-4 text-body",
  lg: "h-10 px-5 text-body",
  icon: "h-9 w-9",
  "icon-sm": "h-8 w-8",
};

export const buttonClass = ({
  variant = "primary",
  size = "md",
  className,
} = {}) =>
  cn(buttonBase, buttonVariants[variant], buttonSizes[size], className);
