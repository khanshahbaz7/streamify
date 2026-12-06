import { Check, LogOut, Monitor, Moon, Sun } from "lucide-react";
import useAuthUser from "../hooks/useAuthUser";
import useLogout from "../hooks/useLogout";
import { useThemeStore } from "../store/useThemeStore";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { cn } from "../lib/utils";

const modes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

const SettingsPage = () => {
  const { authUser } = useAuthUser();
  const { logoutMutation, isPending } = useLogout();
  const { mode, setMode } = useThemeStore();

  return (
    <div className="page-container max-w-2xl space-y-6">
      <header>
        <h1 className="text-h1">Settings</h1>
        <p className="mt-1 text-body text-content-secondary">
          Appearance and account preferences.
        </p>
      </header>

      <section className="surface-card p-5 sm:p-6">
        <h2 className="text-h3">Appearance</h2>
        <p className="mt-1 text-body text-content-secondary">
          Applies to the whole app on this device.
        </p>

        <div
          className="mt-4 grid gap-2 sm:grid-cols-3"
          role="radiogroup"
          aria-label="Theme"
        >
          {modes.map((option) => {
            const active = mode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMode(option.value)}
                className={cn(
                  "flex items-center gap-2 rounded-md border px-3 py-2.5 text-body transition-colors",
                  active
                    ? "border-accent bg-accent-soft text-accent-strong"
                    : "border-border bg-surface text-content-secondary hover:bg-surface-secondary",
                )}
              >
                <option.icon className="size-4" aria-hidden="true" />
                <span className="flex-1 text-left">{option.label}</span>
                {active && <Check className="size-4" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </section>

      <section className="surface-card p-5 sm:p-6">
        <h2 className="text-h3">Account</h2>
        <div className="mt-4 flex items-center gap-3">
          <Avatar
            src={authUser?.profilePic}
            name={authUser?.fullName}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-body font-medium text-content">
              {authUser?.fullName}
            </p>
            <p className="truncate text-caption text-content-secondary">
              {authUser?.email}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => logoutMutation()}
            disabled={isPending}
          >
            <LogOut className="size-4" aria-hidden="true" />
            {isPending ? "Signing out…" : "Sign out"}
          </Button>
        </div>
      </section>

      <section className="rounded-lg border border-dashed border-border p-4">
        <h2 className="text-caption font-medium text-content">
          Not available yet
        </h2>
        <p className="mt-1 text-caption text-content-secondary">
          Notification and privacy settings aren't supported by the backend
          yet, so there are no controls to show here.
        </p>
      </section>
    </div>
  );
};

export default SettingsPage;
