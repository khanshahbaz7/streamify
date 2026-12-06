import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";

export const Dropdown = ({ trigger, children, align = "end", className }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div onClick={() => setOpen((value) => !value)} className="contents">
        {trigger}
      </div>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute top-full z-40 mt-2 min-w-48 animate-fade-in overflow-hidden rounded-lg border border-border bg-surface p-1 shadow-popover",
            align === "end" ? "right-0" : "left-0",
          )}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export const DropdownItem = ({ icon: Icon, className, children, ...props }) => (
  <button
    type="button"
    role="menuitem"
    className={cn(
      "flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-body text-content transition-colors hover:bg-surface-secondary",
      className,
    )}
    {...props}
  >
    {Icon && <Icon className="size-4 text-content-secondary" />}
    {children}
  </button>
);

export default Dropdown;
