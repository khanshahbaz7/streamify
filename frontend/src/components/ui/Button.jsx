import { Loader2 } from "lucide-react";
import { cn } from "../../lib/utils";
import { buttonClass } from "./buttonStyles";

export const Button = ({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  className,
  children,
  disabled,
  type = "button",
  ...props
}) => (
  <button
    type={type}
    disabled={disabled || loading}
    className={cn(
      buttonClass({ variant, size }),
      fullWidth && "w-full",
      className,
    )}
    {...props}
  >
    {loading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
    {children}
  </button>
);

export default Button;
