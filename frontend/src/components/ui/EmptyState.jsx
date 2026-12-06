import { cn } from "../../lib/utils";

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
  className,
}) => (
  <div
    className={cn(
      "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-surface/60 px-6 py-12 text-center",
      className,
    )}
  >
    {Icon && (
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-surface-secondary text-content-secondary">
        <Icon className="size-5" aria-hidden="true" />
      </div>
    )}
    <h3 className="text-h3">{title}</h3>
    {description && (
      <p className="mt-1.5 max-w-sm text-body text-content-secondary">
        {description}
      </p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
