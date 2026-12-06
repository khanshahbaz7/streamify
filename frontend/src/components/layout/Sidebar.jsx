import { NavLink, useLocation } from "react-router";
import {
  Compass,
  Home,
  MessagesSquare,
  Settings,
  UserRound,
  Users,
} from "lucide-react";
import { cn, capitialize } from "../../lib/utils";
import useAuthUser from "../../hooks/useAuthUser";
import { useFriendRequests } from "../../hooks/useUsers";
import { Avatar } from "../ui/Avatar";

const mainNav = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/discover", label: "Discover", icon: Compass },
  { to: "/messages", label: "Messages", icon: MessagesSquare, match: ["/messages", "/chat"] },
  { to: "/friends", label: "Friends", icon: Users, badge: "requests" },
];

const accountNav = [
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
];

const isRouteActive = (pathname, item, isActive) => {
  if (isActive) return true;
  return item.match?.some((prefix) => pathname.startsWith(prefix)) ?? false;
};

const linkClass = (active) =>
  cn(
    "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-body transition-colors duration-fast",
    active
      ? "bg-accent-soft font-semibold text-accent-strong"
      : "text-content-secondary hover:bg-surface-secondary hover:text-content",
  );

const Sidebar = () => {
  const { authUser } = useAuthUser();
  const { data: requests } = useFriendRequests();
  const { pathname } = useLocation();
  const incomingCount = requests?.incomingReqs?.length ?? 0;

  return (
    <aside className="sticky top-0 hidden h-dvh w-[248px] shrink-0 flex-col border-r border-border bg-surface lg:flex">
      <div className="flex h-14 items-center border-b border-border px-4">
        <span className="text-h3 font-extrabold tracking-tight text-content">
          Streamify
        </span>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Main">
        <div>
          <p className="px-2 pb-2 text-micro font-medium uppercase tracking-wider text-content-secondary">
            Main
          </p>
          <ul className="space-y-0.5">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    linkClass(isRouteActive(pathname, item, isActive))
                  }
                >
                  <item.icon className="size-4" aria-hidden="true" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge === "requests" && incomingCount > 0 && (
                    <span
                      className="rounded-full bg-accent px-1.5 py-0.5 text-micro font-semibold text-accent-contrast"
                      aria-label={`${incomingCount} friend requests`}
                    >
                      {incomingCount}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="px-2 pb-2 text-micro font-medium uppercase tracking-wider text-content-secondary">
            Account
          </p>
          <ul className="space-y-0.5">
            {accountNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={({ isActive }) => linkClass(isActive)}>
                  <item.icon className="size-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {authUser && (
        <NavLink
          to="/profile"
          className="m-3 flex items-center gap-2.5 rounded-lg border border-border p-2.5 transition-colors hover:bg-surface-secondary"
        >
          <Avatar src={authUser.profilePic} name={authUser.fullName} size="sm" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-caption font-medium text-content">
              {authUser.fullName}
            </span>
            <span className="block truncate text-micro text-content-secondary">
              {authUser.nativeLanguage
                ? `Native ${capitialize(authUser.nativeLanguage)}`
                : authUser.email}
            </span>
          </span>
        </NavLink>
      )}
    </aside>
  );
};

export default Sidebar;
