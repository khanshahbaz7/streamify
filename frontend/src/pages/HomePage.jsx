import { useMemo } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  MessagesSquare,
  UserPlus,
  Users,
} from "lucide-react";
import useAuthUser from "../hooks/useAuthUser";
import {
  useFriends,
  useOutgoingFriendRequests,
  useRecommendedUsers,
  useSendFriendRequest,
} from "../hooks/useUsers";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { UserCard } from "../components/users/UserCard";
import { LanguageBadge } from "../components/users/LanguageBadge";
import { CardSkeleton, Skeleton } from "../components/ui/Skeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { capitialize, firstName, greeting } from "../lib/utils";

const HomePage = () => {
  const { authUser } = useAuthUser();
  const friendsQuery = useFriends();
  const usersQuery = useRecommendedUsers();
  const outgoingQuery = useOutgoingFriendRequests();
  const { mutate: sendRequest, isPending } = useSendFriendRequest();

  const friends = friendsQuery.data ?? [];
  const recommended = usersQuery.data ?? [];

  const outgoingIds = useMemo(
    () => new Set((outgoingQuery.data ?? []).map((req) => req.recipient?._id)),
    [outgoingQuery.data],
  );

  return (
    <div className="page-container space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-h1">
            {greeting()}, {firstName(authUser?.fullName) || "there"}
          </h1>
          <p className="mt-1 text-body text-content-secondary">
            Here's what's happening in your language exchange.
          </p>
        </div>
        <Link
          to="/discover"
          className="inline-flex h-8 items-center gap-2 self-start rounded-md border border-border bg-surface px-3 text-caption font-semibold text-content transition-colors hover:bg-surface-secondary"
        >
          Find people
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="surface-card p-5">
          <p className="text-micro font-medium uppercase tracking-wider text-content-secondary">
            Your exchange
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <LanguageBadge language={authUser?.nativeLanguage} kind="native" />
            <ArrowRight
              className="size-4 text-content-secondary"
              aria-hidden="true"
            />
            <LanguageBadge
              language={authUser?.learningLanguage}
              kind="learning"
            />
          </div>
          <p className="mt-3 text-body text-content-secondary">
            {authUser?.nativeLanguage && authUser?.learningLanguage
              ? `You speak ${capitialize(authUser.nativeLanguage)} and you're learning ${capitialize(authUser.learningLanguage)}.`
              : "Complete your profile to show your languages."}
          </p>
          <Link
            to="/profile"
            className="mt-4 inline-flex text-caption font-medium text-accent-strong hover:underline"
          >
            Edit profile
          </Link>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-micro font-medium uppercase tracking-wider text-content-secondary">
              Friends
            </p>
            <Link
              to="/friends"
              className="text-caption font-medium text-accent-strong hover:underline"
            >
              View all
            </Link>
          </div>

          {friendsQuery.isLoading ? (
            <div className="mt-4 space-y-3">
              <Skeleton className="h-8 w-3/5" />
              <Skeleton className="h-8 w-2/5" />
            </div>
          ) : friends.length === 0 ? (
            <p className="mt-3 text-body text-content-secondary">
              No friends yet. Send a request to get started.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {friends.slice(0, 4).map((friend) => (
                <li key={friend._id}>
                  <Link
                    to={`/chat/${friend._id}`}
                    className="flex items-center gap-2.5 rounded-md p-1.5 transition-colors hover:bg-surface-secondary"
                  >
                    <Avatar
                      src={friend.profilePic}
                      name={friend.fullName}
                      size="sm"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-body text-content">
                        {friend.fullName}
                      </span>
                      <span className="block truncate text-micro text-content-secondary">
                        {friend.learningLanguage
                          ? `Learning ${capitialize(friend.learningLanguage)}`
                          : "Ready to chat"}
                      </span>
                    </span>
                    <MessagesSquare
                      className="size-4 shrink-0 text-content-secondary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-h2">People to meet</h2>
            <p className="mt-1 text-body text-content-secondary">
              Learners you're not connected with yet.
            </p>
          </div>
          <Link
            to="/discover"
            className="hidden text-caption font-medium text-accent-strong hover:underline sm:block"
          >
            Browse all
          </Link>
        </div>

        {usersQuery.isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        ) : usersQuery.isError ? (
          <EmptyState
            icon={Users}
            title="We couldn't load suggestions"
            description="Check your connection and try again."
            action={
              <Button variant="outline" onClick={() => usersQuery.refetch()}>
                Try again
              </Button>
            }
          />
        ) : recommended.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No new faces right now"
            description="You're connected with everyone we know about. Check back soon."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {recommended.slice(0, 6).map((user) => {
              const sent = outgoingIds.has(user._id);
              return (
                <UserCard
                  key={user._id}
                  user={user}
                  action={
                    <Button
                      size="sm"
                      variant={sent ? "secondary" : "primary"}
                      fullWidth
                      disabled={sent || isPending}
                      onClick={() => sendRequest(user._id)}
                    >
                      {sent ? (
                        <>
                          <CheckCircle2 className="size-4" aria-hidden="true" />
                          Request sent
                        </>
                      ) : (
                        <>
                          <UserPlus className="size-4" aria-hidden="true" />
                          Add friend
                        </>
                      )}
                    </Button>
                  }
                />
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
