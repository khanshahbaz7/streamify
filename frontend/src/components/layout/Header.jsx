import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Bell,
  LogOut,
  Search,
  Settings,
  UserRound,
} from "lucide-react";
import useAuthUser from "../../hooks/useAuthUser";
import useLogout from "../../hooks/useLogout";
import { useFriendRequests } from "../../hooks/useUsers";
import { useThemeStore } from "../../store/useThemeStore";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { Dropdown, DropdownItem } from "../ui/Dropdown";
import ThemeToggle from "../ThemeToggle";

const Header = () => {
  const { authUser } = useAuthUser();
  const { logoutMutation, isPending } = useLogout();
  const { data: requests } = useFriendRequests();
  const { mode, resolved, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const incomingCount = requests?.incomingReqs?.length ?? 0;

  const onSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    navigate(value ? `/discover?q=${encodeURIComponent(value)}` : "/discover");
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:px-6 lg:px-8">
      <Link to="/" className="flex items-center lg:hidden">
        <span className="text-body font-extrabold tracking-tight">Streamify</span>
      </Link>

      <form
        onSubmit={onSearch}
        role="search"
        className="ml-auto hidden w-full max-w-xs items-center md:flex"
      >
        <label htmlFor="global-search" className="sr-only">
          Search people
        </label>
        <div className="relative w-full">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-content-secondary"
            aria-hidden="true"
          />
          <input
            id="global-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search people"
            className="h-9 w-full rounded-md border border-border bg-surface pl-8 pr-3 text-body text-content placeholder:text-content-secondary/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
          />
        </div>
      </form>

      <div className="ml-auto flex items-center gap-1 md:ml-2">
        <Link
          to="/notifications"
          className="relative flex size-9 items-center justify-center rounded-md text-content-secondary transition-colors hover:bg-surface-secondary hover:text-content"
          aria-label={
            incomingCount > 0
              ? `Notifications, ${incomingCount} friend requests`
              : "Notifications"
          }
        >
          <Bell className="size-[18px]" aria-hidden="true" />
          {incomingCount > 0 && (
            <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-danger" />
          )}
        </Link>

        <ThemeToggle mode={mode} resolved={resolved} onToggle={toggleTheme} />

        {authUser && (
          <Dropdown
            trigger={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Account menu"
                aria-haspopup="menu"
              >
                <Avatar
                  src={authUser.profilePic}
                  name={authUser.fullName}
                  size="sm"
                />
              </Button>
            }
          >
            <div className="border-b border-border px-2.5 pb-2 pt-1.5">
              <p className="truncate text-caption font-medium text-content">
                {authUser.fullName}
              </p>
              <p className="truncate text-micro text-content-secondary">
                {authUser.email}
              </p>
            </div>
            <div className="pt-1">
              <DropdownItem
                icon={UserRound}
                onClick={() => navigate("/profile")}
              >
                Profile
              </DropdownItem>
              <DropdownItem
                icon={Settings}
                onClick={() => navigate("/settings")}
              >
                Settings
              </DropdownItem>
              <DropdownItem
                icon={LogOut}
                onClick={() => logoutMutation()}
                disabled={isPending}
              >
                {isPending ? "Signing out…" : "Sign out"}
              </DropdownItem>
            </div>
          </Dropdown>
        )}
      </div>
    </header>
  );
};

export default Header;
