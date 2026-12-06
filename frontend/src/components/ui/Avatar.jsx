import { useState } from "react";
import { cn, initials } from "../../lib/utils";

const sizes = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-[11px]",
  md: "size-10 text-caption",
  lg: "size-14 text-body",
  xl: "size-20 text-h3",
};

export const Avatar = ({
  src,
  name = "",
  size = "md",
  className,
  ring = false,
  ...props
}) => {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-secondary font-medium text-content-secondary",
        sizes[size],
        ring && "ring-2 ring-surface",
        className,
      )}
      {...props}
    >
      {showImage ? (
        <img
          src={src}
          alt={name ? `${name}'s avatar` : "User avatar"}
          className="size-full object-cover"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden="true">{initials(name)}</span>
      )}
    </span>
  );
};

export default Avatar;
