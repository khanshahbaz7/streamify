import { Link } from "react-router";
import { Clock, Compass, UserPlus, Users } from "lucide-react";
import toast from "react-hot-toast";
import {
  useAcceptFriendRequest,
  useFriendRequests,
  useFriends,
  useOutgoingFriendRequests,
} from "../hooks/useUsers";
import { FriendCard } from "../components/friends/FriendCard";
import { FriendRequestCard } from "../components/friends/FriendRequestCard";
import { Avatar } from "../components/ui/Avatar";
import { buttonClass } from "../components/ui/buttonStyles";
import { EmptyState } from "../components/ui/EmptyState";
import { Skeleton } from "../components/ui/Skeleton";

const FriendsPage = () => {
  const friendsQuery = useFriends();
  const requestsQuery = useFriendRequests();
  const outgoingQuery = useOutgoingFriendRequests();
  const acceptMutation = useAcceptFriendRequest();

  const friends = friendsQuery.data ?? [];
  const incoming = requestsQuery.data?.incomingReqs ?? [];
  const outgoing = outgoingQuery.data ?? [];

  const onAccept = (requestId) => {
    acceptMutation.mutate(requestId, {
      onSuccess: () => toast.success("Friend request accepted."),
      onError: (error) =>
        toast.error(
          error?.response?.data?.message || "Could not accept the request.",
        ),
    });
  };

  return (
    <div className="page-container space-y-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-h1">Friends</h1>
          <p className="mt-1 text-body text-content-secondary">
            Your practice partners, requests and pending invites.
          </p>
        </div>
        <Link to="/discover" className={buttonClass({ variant: "outline", size: "sm" })}>
          <Compass className="size-4" aria-hidden="true" />
          Find people
        </Link>
      </header>

      {incoming.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-h3">
            Requests
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-caption font-medium text-accent-strong">
              {incoming.length}
            </span>
          </h2>
          <div className="space-y-2.5">
            {incoming.map((request) => (
              <FriendRequestCard
                key={request._id}
                user={request.sender}
                accepting={
                  acceptMutation.isPending &&
                  acceptMutation.variables === request._id
                }
                onAccept={() => onAccept(request._id)}
              />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-h3">Your friends</h2>

        {friendsQuery.isLoading ? (
          <div className="grid gap-2.5 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3.5"
              >
                <Skeleton className="size-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-2/5" />
                  <Skeleton className="h-3 w-3/5" />
                </div>
              </div>
            ))}
          </div>
        ) : friends.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No friends yet"
            description="Send a friend request to someone learning your language."
            action={
              <Link to="/discover" className={buttonClass()}>
                <UserPlus className="size-4" aria-hidden="true" />
                Find people
              </Link>
            }
          />
        ) : (
          <div className="grid gap-2.5 md:grid-cols-2">
            {friends.map((friend) => (
              <FriendCard key={friend._id} friend={friend} />
            ))}
          </div>
        )}
      </section>

      {outgoing.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-h3">
            <Clock className="size-4 text-content-secondary" aria-hidden="true" />
            Pending invites
          </h2>
          <div className="space-y-2">
            {outgoing.map((request) => (
              <div
                key={request._id}
                className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
              >
                <Avatar
                  src={request.recipient?.profilePic}
                  name={request.recipient?.fullName}
                  size="sm"
                />
                <span className="min-w-0 flex-1 truncate text-body text-content">
                  {request.recipient?.fullName}
                </span>
                <span className="text-caption text-content-secondary">
                  Waiting for a reply
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <p className="text-caption text-content-secondary">
        Removing friends isn't supported yet.
      </p>
    </div>
  );
};

export default FriendsPage;
