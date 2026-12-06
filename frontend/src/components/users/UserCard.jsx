import { MapPin } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { LanguageBadge } from "./LanguageBadge";

export const UserCard = ({ user, action, footer, className = "" }) => (
  <article
    className={`flex h-full flex-col rounded-lg border border-border bg-surface p-4 transition-colors duration-fast hover:border-accent/40 ${className}`}
  >
    <div className="flex items-start gap-3">
      <Avatar src={user.profilePic} name={user.fullName} size="md" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-body font-semibold text-content">
          {user.fullName}
        </h3>
        {user.location ? (
          <p className="mt-0.5 flex items-center gap-1 text-caption text-content-secondary">
            <MapPin className="size-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{user.location}</span>
          </p>
        ) : (
          <p className="mt-0.5 text-caption text-content-secondary">
            Language learner
          </p>
        )}
      </div>
    </div>

    <div className="mt-3 flex flex-wrap gap-1.5">
      <LanguageBadge language={user.nativeLanguage} kind="native" />
      <LanguageBadge language={user.learningLanguage} kind="learning" />
    </div>

    {user.bio && (
      <p className="mt-3 line-clamp-2 text-body text-content-secondary">
        {user.bio}
      </p>
    )}

    {(action || footer) && (
      <div className="mt-auto flex items-center gap-2 pt-4">
        {action}
        {footer}
      </div>
    )}
  </article>
);

export default UserCard;
