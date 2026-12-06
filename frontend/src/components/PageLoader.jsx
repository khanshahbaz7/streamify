import { Loader2 } from "lucide-react";

const PageLoader = ({ label = "Loading" }) => (
  <div
    className="flex min-h-dvh items-center justify-center bg-background"
    role="status"
    aria-live="polite"
  >
    <div className="flex flex-col items-center gap-3">
      <Loader2 className="size-6 animate-spin text-accent-strong" aria-hidden="true" />
      <span className="text-caption text-content-secondary">{label}…</span>
    </div>
  </div>
);

export default PageLoader;
