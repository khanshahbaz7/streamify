import { Link } from "react-router";
import { Check, X } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { LanguageBadge } from "../users/LanguageBadge";

export const FriendRequestCard = ({
  user,
  onAccept,
  accepting = false,
  onDismiss,
  tone = "incoming",
}) => (
  <article className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-4 sm:flex-row sm:items-center">
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <Avatar src={user.profilePic} name={user.fullName} size="md" />
      <div className="min-w-0">
        <Link
          to={`/chat/${user._id}`}
          className="block truncate text-body font-semibold text-content hover:text-accent-strong"
        >
          {user.fullName}
        </Link>
        <div className="mt-1 flex flex-wrap gap-1.5">
          <LanguageBadge language={user.nativeLanguage} kind="native" />
          <LanguageBadge language={user.learningLanguage} kind="learning" />
        </div>
      </div>
    </div>

    <div className="flex items-center gap-2 sm:shrink-0">
      {tone === "incoming" ? (
        <>
          <Button
            size="sm"
            onClick={onAccept}
            loading={accepting}
            aria-label={`Accept friend request from ${user.fullName}`}
          >
            <Check className="size-4" aria-hidden="true" />
            Accept
          </Button>
          {onDismiss && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onDismiss}
              aria-label="Dismiss"
            >
              <X className="size-4" aria-hidden="true" />
            </Button>
          )}
        </>
      ) : (
        <span className="rounded-full bg-surface-secondary px-2.5 py-1 text-caption text-content-secondary">
          Request pending
        </span>
      )}
    </div>
  </article>
);

export default FriendRequestCard;
