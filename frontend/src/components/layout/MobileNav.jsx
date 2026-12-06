import { NavLink, useLocation } from "react-router";
import { Compass, Home, MessagesSquare, UserRound, Users } from "lucide-react";
import { cn } from "../../lib/utils";

const items = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/discover", label: "Discover", icon: Compass },
  { to: "/messages", label: "Messages", icon: MessagesSquare, match: ["/messages", "/chat"] },
  { to: "/friends", label: "Friends", icon: Users },
  { to: "/profile", label: "You", icon: UserRound },
];

const MobileNav = () => {
  const { pathname } = useLocation();

  return (
  <nav
    className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 backdrop-blur lg:hidden"
    aria-label="Primary"
  >
    <ul className="safe-bottom mx-auto flex max-w-lg items-stretch justify-between px-2">
      {items.map((item) => (
        <li key={item.to} className="flex-1">
          <NavLink
            to={item.to}
            end={item.end}
            className={({ isActive }) => {
              const active =
                isActive ||
                item.match?.some((prefix) =>
                  pathname.startsWith(prefix),
                );
              return cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 text-micro transition-colors",
                active ? "text-accent-strong" : "text-content-secondary",
              );
            }}
          >
            <item.icon className="size-5" aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
  );
};

export default MobileNav;
