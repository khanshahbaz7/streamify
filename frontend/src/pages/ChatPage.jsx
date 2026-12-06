import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Channel,
  Chat,
  MessageInput,
  MessageList,
  Window,
} from "stream-chat-react";
import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Info,
  MessagesSquare,
  Phone,
  Search,
  X,
} from "lucide-react";
import useAuthUser from "../hooks/useAuthUser";
import { useFriends } from "../hooks/useUsers";
import { getStreamToken } from "../lib/api";
import { capitialize, channelIdFor, cn } from "../lib/utils";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { Skeleton } from "../components/ui/Skeleton";
import { LanguageBadge } from "../components/users/LanguageBadge";
import ChatLoader from "../components/ChatLoader";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const ChatPage = () => {
  const { id: targetUserId } = useParams();
  const { authUser } = useAuthUser();
  const friendsQuery = useFriends();
  const navigate = useNavigate();

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  const [search, setSearch] = useState("");

  const {
    data: tokenData,
    isError: tokenError,
    isLoading: tokenLoading,
  } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: Boolean(authUser),
    staleTime: 10 * 60 * 1000,
    retry: 1,
  });

  const friends = useMemo(() => friendsQuery.data ?? [], [friendsQuery.data]);

  const friend = useMemo(
    () => friends.find((item) => item._id === targetUserId) ?? null,
    [friends, targetUserId],
  );

  const filteredFriends = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return friends;
    return friends.filter((item) =>
      item.fullName?.toLowerCase().includes(term),
    );
  }, [friends, search]);

  // Connect the Stream Chat client once we have a token.
  useEffect(() => {
    if (!tokenData?.token || !authUser || !STREAM_API_KEY) return;

    let cancelled = false;

    const connect = async () => {
      try {
        const client = StreamChat.getInstance(STREAM_API_KEY);
        const userId = String(authUser._id);

        if (client.userID && client.userID !== userId) {
          await client.disconnectUser();
        }
        if (!client.userID) {
          await client.connectUser(
            {
              id: userId,
              name: authUser.fullName,
              image: authUser.profilePic,
            },
            tokenData.token,
          );
        }
        if (!cancelled) setChatClient(client);
      } catch (error) {
        console.error("Error connecting to chat:", error);
        if (!cancelled)
          toast.error("Could not connect to chat. Please refresh and retry.");
      }
    };

    connect();

    return () => {
      cancelled = true;
    };
  }, [tokenData?.token, authUser]);

  // Watch the 1:1 channel for the selected friend.
  useEffect(() => {
    if (!chatClient || !authUser || !targetUserId) return;

    let active = true;
    const channelId = channelIdFor(String(authUser._id), String(targetUserId));
    const nextChannel = chatClient.channel("messaging", channelId, {
      members: [String(authUser._id), String(targetUserId)],
    });

    nextChannel
      .watch()
      .then(() => {
        if (active) setChannel(nextChannel);
      })
      .catch((error) => {
        console.error("Error opening channel:", error);
        if (active) toast.error("Could not open this conversation.");
      });

    return () => {
      active = false;
    };
  }, [chatClient, authUser, targetUserId]);

  const tokenFailed = tokenError || (!tokenLoading && !tokenData?.token);

  const handleStartCall = async () => {
    if (!channel) return;
    const callUrl = `${window.location.origin}/call/${channel.id}`;
    try {
      await channel.sendMessage({
        text: `I have started a video call. Join me here: ${callUrl}`,
      });
      toast.success("Video call link sent.");
      navigate(`/call/${channel.id}`);
    } catch (error) {
      console.error("Error starting call:", error);
      toast.error("Could not start the call. Please try again.");
    }
  };

  return (
    <div className="flex h-[calc(100dvh-136px)] overflow-hidden border-t border-border bg-surface lg:h-[calc(100dvh-56px)] lg:border-t-0">
      {/* Conversation list */}
      <aside
        className={cn(
          "flex w-full shrink-0 flex-col border-r border-border md:w-72",
          targetUserId ? "hidden md:flex" : "flex",
        )}
        aria-label="Conversations"
      >
        <div className="border-b border-border p-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-content-secondary"
              aria-hidden="true"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations"
              aria-label="Search conversations"
              className="h-9 w-full rounded-md border border-border bg-background pl-8 pr-3 text-body text-content placeholder:text-content-secondary/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {friendsQuery.isLoading ? (
            <div className="space-y-2 p-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-12 w-full" />
              ))}
            </div>
          ) : filteredFriends.length === 0 ? (
            <div className="p-4 text-center">
              <p className="text-body text-content-secondary">
                {friends.length === 0
                  ? "Add a friend to start a conversation."
                  : "No conversations match your search."}
              </p>
              {friends.length === 0 && (
                <Link
                  to="/discover"
                  className="mt-2 inline-block text-caption font-medium text-accent-strong hover:underline"
                >
                  Find people
                </Link>
              )}
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filteredFriends.map((item) => {
                const active = item._id === targetUserId;
                return (
                  <li key={item._id}>
                    <Link
                      to={`/chat/${item._id}`}
                      className={cn(
                        "flex items-center gap-2.5 rounded-md p-2 transition-colors",
                        active
                          ? "bg-accent-soft text-accent-strong"
                          : "text-content hover:bg-surface-secondary",
                      )}
                    >
                      <Avatar
                        src={item.profilePic}
                        name={item.fullName}
                        size="sm"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-body">
                          {item.fullName}
                        </span>
                        <span className="block truncate text-micro text-content-secondary">
                          {item.learningLanguage
                            ? `Learning ${capitialize(item.learningLanguage)}`
                            : "Available"}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>

      {/* Conversation */}
      <section className="flex min-w-0 flex-1 flex-col">
        {!targetUserId ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <EmptyState
              icon={MessagesSquare}
              title="Select a conversation"
              description="Pick a friend on the left to start messaging."
            />
          </div>
        ) : tokenFailed ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <EmptyState
              icon={MessagesSquare}
              title="Chat is unavailable"
              description="We couldn't get a chat token from the server. Check that the backend is running and try again."
              action={
                <Button variant="outline" onClick={() => navigate("/messages")}>
                  Back to conversations
                </Button>
              }
            />
          </div>
        ) : !chatClient || !channel ? (
          <ChatLoader />
        ) : (
          <Chat client={chatClient}>
            <Channel channel={channel}>
              <div className="flex h-full min-w-0 flex-1 flex-col">
                <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-3 sm:px-4">
                  <Link
                    to="/messages"
                    className="flex size-8 items-center justify-center rounded-md text-content-secondary hover:bg-surface-secondary hover:text-content md:hidden"
                    aria-label="Back to conversations"
                  >
                    <ArrowLeft className="size-4" />
                  </Link>

                  <Avatar
                    src={friend?.profilePic}
                    name={friend?.fullName ?? "Conversation"}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-body font-semibold text-content">
                      {friend?.fullName ?? "Conversation"}
                    </p>
                    {friend && (
                      <div className="hidden items-center gap-1.5 sm:flex">
                        <LanguageBadge
                          language={friend.nativeLanguage}
                          kind="native"
                        />
                        <LanguageBadge
                          language={friend.learningLanguage}
                          kind="learning"
                        />
                      </div>
                    )}
                  </div>

                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={handleStartCall}
                    aria-label="Start a video call"
                    title="Start a video call"
                  >
                    <Phone className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setShowInfo((value) => !value)}
                    aria-label="Toggle conversation details"
                    aria-pressed={showInfo}
                  >
                    <Info className="size-4" />
                  </Button>
                </header>

                <div className="min-h-0 flex-1">
                  <Window>
                    <MessageList />
                    <MessageInput focus />
                  </Window>
                </div>
              </div>
            </Channel>
          </Chat>
        )}
      </section>

      {/* Details panel */}
      {targetUserId && showInfo && friend && (
        <aside className="hidden w-72 shrink-0 flex-col border-l border-border p-4 xl:flex">
          <div className="flex items-center justify-between">
            <h2 className="text-caption font-medium uppercase tracking-wider text-content-secondary">
              About
            </h2>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setShowInfo(false)}
              aria-label="Close details"
            >
              <X className="size-4" />
            </Button>
          </div>

          <div className="mt-4 flex flex-col items-center text-center">
            <Avatar
              src={friend.profilePic}
              name={friend.fullName}
              size="xl"
            />
            <p className="mt-3 text-body font-semibold text-content">
              {friend.fullName}
            </p>
            {friend.location && (
              <p className="text-caption text-content-secondary">
                {friend.location}
              </p>
            )}
            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              <LanguageBadge language={friend.nativeLanguage} kind="native" />
              <LanguageBadge
                language={friend.learningLanguage}
                kind="learning"
              />
            </div>
          </div>

          {friend.bio && (
            <p className="mt-4 border-t border-border pt-4 text-body text-content-secondary">
              {friend.bio}
            </p>
          )}
        </aside>
      )}
    </div>
  );
};

export default ChatPage;
