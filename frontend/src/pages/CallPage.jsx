import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  CallControls,
  CallingState,
  SpeakerLayout,
  StreamCall,
  StreamTheme,
  StreamVideo,
  StreamVideoClient,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import "@stream-io/video-react-sdk/dist/css/styles.css";
import { ArrowLeft, Loader2, PhoneOff } from "lucide-react";
import useAuthUser from "../hooks/useAuthUser";
import { getStreamToken } from "../lib/api";
import { Button } from "../components/ui/Button";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const CallPage = () => {
  const { id: callId } = useParams();
  const navigate = useNavigate();
  const { authUser, isLoading } = useAuthUser();

  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [status, setStatus] = useState("connecting"); // connecting | ready | error

  const {
    data: tokenData,
    isError: tokenError,
  } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: Boolean(authUser),
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    if (!authUser || !tokenData?.token || !callId || !STREAM_API_KEY) return;

    let cancelled = false;
    let videoClient;

    const join = async () => {
      try {
        videoClient = new StreamVideoClient({
          apiKey: STREAM_API_KEY,
          user: {
            id: String(authUser._id),
            name: authUser.fullName,
            image: authUser.profilePic,
          },
          token: tokenData.token,
        });

        const callInstance = videoClient.call("default", callId);
        await callInstance.join({ create: true });

        if (cancelled) {
          await videoClient.disconnectUser().catch(() => {});
          return;
        }

        setClient(videoClient);
        setCall(callInstance);
        setStatus("ready");
      } catch (error) {
        console.error("Error joining call:", error);
        if (!cancelled) setStatus("error");
      }
    };

    join();

    return () => {
      cancelled = true;
      if (videoClient) videoClient.disconnectUser().catch(() => {});
    };
  }, [authUser, tokenData?.token, callId]);

  const failed = status === "error" || tokenError;
  const waiting = isLoading || (!failed && status === "connecting");

  return (
    <div className="call-surface flex min-h-dvh flex-col">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-white/10 px-4">
        <Link
          to="/messages"
          className="flex size-8 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Leave call and go back"
        >
          <ArrowLeft className="size-4" />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-body font-medium text-white">Video call</p>
          <p className="truncate text-micro text-white/50">
            {callId ? `Room ${callId}` : "Lobby"}
          </p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-micro text-white/70">
          <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
          {status === "ready" ? "Connected" : failed ? "Not connected" : "Connecting"}
        </span>
      </header>

      <div className="relative min-h-0 flex-1">
        {waiting && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-white/70">
              <Loader2 className="size-6 animate-spin" aria-hidden="true" />
              <p className="text-caption">Joining the call…</p>
            </div>
          </div>
        )}

        {failed && (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="max-w-sm text-center">
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-white/10 text-white/70">
                <PhoneOff className="size-5" aria-hidden="true" />
              </div>
              <h1 className="text-h3 text-white">Couldn't join the call</h1>
              <p className="mt-1.5 text-body text-white/60">
                The call may have ended, or your camera and microphone
                permissions were denied.
              </p>
              <Button
                variant="outline"
                className="mt-5 border-white/20 text-white hover:bg-white/10"
                onClick={() => navigate("/messages")}
              >
                Back to messages
              </Button>
            </div>
          </div>
        )}

        {status === "ready" && client && call && (
          <StreamVideo client={client}>
            <StreamCall call={call}>
              <CallContent />
            </StreamCall>
          </StreamVideo>
        )}
      </div>
    </div>
  );
};

const CallContent = () => {
  const { useCallCallingState } = useCallStateHooks();
  const callingState = useCallCallingState();
  const navigate = useNavigate();

  useEffect(() => {
    if (callingState === CallingState.LEFT) navigate("/messages");
  }, [callingState, navigate]);

  return (
    <StreamTheme className="h-full">
      <div className="flex h-full flex-col">
        <div className="min-h-0 flex-1">
          <SpeakerLayout />
        </div>
        <CallControls />
      </div>
    </StreamTheme>
  );
};

export default CallPage;
