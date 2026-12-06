import { Link } from "react-router";
import { Bell, CheckCircle2, Clock } from "lucide-react";
import toast from "react-hot-toast";
import {
  useAcceptFriendRequest,
  useFriendRequests,
} from "../hooks/useUsers";
import { FriendRequestCard } from "../components/friends/FriendRequestCard";
import { Avatar } from "../components/ui/Avatar";
import { EmptyState } from "../components/ui/EmptyState";
import { Skeleton } from "../components/ui/Skeleton";
import { formatRelativeTime } from "../lib/utils";

const NotificationsPage = () => {
  const { data, isLoading } = useFriendRequests();
  const acceptMutation = useAcceptFriendRequest();

  const incoming = data?.incomingReqs ?? [];
  const accepted = data?.acceptedReqs ?? [];

  const onAccept = (requestId) =>
    acceptMutation.mutate(requestId, {
      onSuccess: () => toast.success("Friend request accepted."),
      onError: (error) =>
        toast.error(
          error?.response?.data?.message || "Could not accept the request.",
        ),
    });

  return (
    <div className="page-container max-w-3xl space-y-8">
      <header>
        <h1 className="text-h1">Notifications</h1>
        <p className="mt-1 text-body text-content-secondary">
          Friend requests and new connections.
        </p>
      </header>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-20 w-full rounded-lg" />
          ))}
        </div>
      ) : incoming.length === 0 && accepted.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="Nothing new"
          description="When someone sends you a friend request, it will show up here."
          action={
            <Link
              to="/discover"
              className="text-caption font-medium text-accent-strong hover:underline"
            >
              Find people to connect with
            </Link>
          }
        />
      ) : (
        <>
          {incoming.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 text-h3">
                Friend requests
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

          {accepted.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 text-h3">
                <CheckCircle2
                  className="size-4 text-success"
                  aria-hidden="true"
                />
                New connections
              </h2>
              <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
                {accepted.map((request) => (
                  <li key={request._id} className="flex items-center gap-3 p-3.5">
                    <Avatar
                      src={request.recipient?.profilePic}
                      name={request.recipient?.fullName}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-body text-content">
                        <span className="font-medium">
                          {request.recipient?.fullName}
                        </span>{" "}
                        accepted your friend request
                      </p>
                      <p className="flex items-center gap-1 text-micro text-content-secondary">
                        <Clock className="size-3" aria-hidden="true" />
                        {formatRelativeTime(request.updatedAt)}
                      </p>
                    </div>
                    <Link
                      to={`/chat/${request.recipient?._id}`}
                      className="text-caption font-medium text-accent-strong hover:underline"
                    >
                      Message
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default NotificationsPage;
