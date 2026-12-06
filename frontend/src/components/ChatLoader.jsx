import { Loader2 } from "lucide-react";

const ChatLoader = () => (
  <div
    className="flex h-full flex-col items-center justify-center gap-3 p-4"
    role="status"
    aria-live="polite"
  >
    <Loader2 className="size-6 animate-spin text-accent-strong" aria-hidden="true" />
    <p className="text-caption text-content-secondary">
      Connecting to the conversation…
    </p>
  </div>
);

export default ChatLoader;
