import { Link } from "react-router";
import { MessageSquare } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { LanguageBadge } from "../users/LanguageBadge";

const iconLink =
  "flex size-8 items-center justify-center rounded-md text-content-secondary transition-colors hover:bg-surface-secondary hover:text-content";

export const FriendCard = ({ friend }) => (
  <article className="flex items-start gap-3 rounded-lg border border-border bg-surface p-3.5 transition-colors hover:border-accent/40">
    <Link to={`/chat/${friend._id}`} className="shrink-0" tabIndex={-1}>
      <Avatar src={friend.profilePic} name={friend.fullName} size="md" />
    </Link>

    <div className="min-w-0 flex-1">
      <Link
        to={`/chat/${friend._id}`}
        className="block truncate text-body font-semibold text-content hover:text-accent-strong"
      >
        {friend.fullName}
      </Link>
      <div className="mt-1 flex flex-wrap gap-1.5">
        <LanguageBadge language={friend.nativeLanguage} kind="native" />
        <LanguageBadge language={friend.learningLanguage} kind="learning" />
      </div>
    </div>

    <div className="flex shrink-0 items-center gap-1">
      <Link
        to={`/chat/${friend._id}`}
        className={iconLink}
        aria-label={`Message ${friend.fullName}`}
        title="Message"
      >
        <MessageSquare className="size-4" aria-hidden="true" />
      </Link>
    </div>
  </article>
);

export default FriendCard;
