import { useState, useEffect, useRef, useCallback, useLayoutEffect } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useWebRTC } from "@/hooks/useWebRTC";
import { isAuthenticated, getStoredUser } from "@/lib/api";
import {
  type ChatMessage,
  type ChatSession,
  blockUserDuringChat,
  createChatReport,
  createChatSession,
  endChatSession,
  fetchAvailableProfileUserIds,
  fetchBlockedUserIds,
  invokeSmartMatch,
  sendChatMessage,
  subscribeToChatMessages,
} from "@/services/randomChatApi";

let activeStream: MediaStream | null = null;

const stopActiveStream = () => {
  console.log("[RandomChat] stopActiveStream called");
  if (activeStream) {
    const tracks = activeStream.getTracks();
    console.log("[RandomChat] Found", tracks.length, "tracks to stop");
    tracks.forEach((track) => {
      console.log("[RandomChat] Stopping:", track.kind, track.readyState);
      track.stop();
    });
    activeStream = null;
    console.log("[RandomChat] Stream cleared");
  }
};

export function useRandomChat() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const chatMode = searchParams.get("mode") || "video";

  const [isSearching, setIsSearching] = useState(false);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportDescription, setReportDescription] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [peerConnectionState, setPeerConnectionState] = useState<string>("new");
  const [isTestMode, setIsTestMode] = useState(false);
  const [showInvitePanel, setShowInvitePanel] = useState(false);
  const [inviteSearch, setInviteSearch] = useState("");
  const [showCameraPermission, setShowCameraPermission] = useState(false);
  const [cameraStarted, setCameraStarted] = useState(false);
  const [showNoUsersNotification, setShowNoUsersNotification] = useState(false);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  const { toast } = useToast();
  const navigate = useNavigate();
  const webrtc = useWebRTC();

  const isMountedRef = useRef(true);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    console.log("[RandomChat] Stopping camera...");

    stopActiveStream();

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }

    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => {
        track.stop();
      });
      localVideoRef.current.srcObject = null;
    }

    setCameraStarted(false);
    console.log("[RandomChat] Camera fully stopped");
  }, []);

  const checkCameraPreference = useCallback(() => {
    const preference = localStorage.getItem("randomchat_camera_preference");
    return preference;
  }, []);

  const startLocalCamera = useCallback(async () => {
    if (!isMountedRef.current) return;

    stopActiveStream();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      activeStream = stream;
      streamRef.current = stream;

      if (localVideoRef.current && isMountedRef.current) {
        localVideoRef.current.srcObject = stream;
        setCameraStarted(true);
        console.log("[RandomChat] Local camera started");
      } else {
        stream.getTracks().forEach((track) => track.stop());
        activeStream = null;
      }
    } catch (error) {
      console.error("[RandomChat] Error starting camera:", error);
      toast({
        title: "Camera Access Required",
        description: "Please allow camera access in your browser settings to use video chat.",
        variant: "destructive",
      });
    }
  }, [toast]);

  useEffect(() => {
    isMountedRef.current = true;
    console.log("[RandomChat] Component mounted, path:", location.pathname);

    const handleBeforeUnload = () => {
      console.log("[RandomChat] beforeunload triggered");
      stopActiveStream();
    };

    const handlePageHide = () => {
      console.log("[RandomChat] pagehide triggered");
      stopActiveStream();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      isMountedRef.current = false;
      console.log("[RandomChat] Component UNMOUNTING - stopping camera NOW");

      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("pagehide", handlePageHide);

      stopActiveStream();

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }

      if (localVideoRef.current?.srcObject) {
        const stream = localVideoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
        localVideoRef.current.srcObject = null;
      }

      console.log("[RandomChat] Cleanup complete");
    };
  }, [location.pathname]);

  useLayoutEffect(() => {
    return () => {
      console.log("[RandomChat] useLayoutEffect cleanup - SYNC stop");
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
        activeStream = null;
      }
    };
  }, []);

  useEffect(() => {
    if (chatMode === "video" && isMountedRef.current) {
      const preference = checkCameraPreference();

      if (preference === "always") {
        void startLocalCamera();
      } else if (preference === "ask" || !preference) {
        setShowCameraPermission(true);
      }
    }
  }, [chatMode, checkCameraPreference, startLocalCamera]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopCamera();
      } else if (chatMode === "video" && !cameraStarted && isMountedRef.current) {
        const preference = checkCameraPreference();
        if (preference === "always") {
          void startLocalCamera();
        } else {
          setShowCameraPermission(true);
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [chatMode, cameraStarted, stopCamera, checkCameraPreference, startLocalCamera]);

  const handleCameraPermission = useCallback(
    async (remember: boolean) => {
      setShowCameraPermission(false);

      if (remember) {
        localStorage.setItem("randomchat_camera_preference", "always");
      } else {
        localStorage.setItem("randomchat_camera_preference", "ask");
      }

      await startLocalCamera();
    },
    [startLocalCamera]
  );

  const handleRemoteStream = useCallback((stream: MediaStream) => {
    console.log("[RandomChat] Received remote stream");
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = stream;
    }
  }, []);

  const handleConnectionStateChange = useCallback(
    (state: RTCPeerConnectionState) => {
      console.log("[RandomChat] Connection state changed:", state);
      setPeerConnectionState(state);

      if (state === "connected") {
        toast({
          title: "Connected!",
          description: "You are now connected with another user.",
        });
      } else if (state === "disconnected" || state === "failed") {
        toast({
          title: "Connection Lost",
          description: "The other user has disconnected.",
          variant: "destructive",
        });
      }
    },
    [toast]
  );

  const startTestMode = useCallback(async () => {
    setIsTestMode(true);
    setIsSearching(true);

    if (!localVideoRef.current?.srcObject) {
      await startLocalCamera();
    }

    setTimeout(async () => {
      setIsSearching(false);

      setCurrentSession({
        id: "test-session-" + Date.now(),
        user1_id: currentUserId || "test-user-1",
        user2_id: "test-user-2",
        mode: chatMode,
        is_active: true,
      });

      setPeerConnectionState("connected");

      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 480;
      const ctx = canvas.getContext("2d")!;

      let hue = 0;
      const drawTestPattern = () => {
        if (!isTestMode) return;

        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, `hsl(${hue}, 70%, 50%)`);
        gradient.addColorStop(1, `hsl(${(hue + 60) % 360}, 70%, 50%)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2 - 40, 80, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.fill();

        ctx.fillStyle = "#333";
        ctx.beginPath();
        ctx.arc(canvas.width / 2 - 25, canvas.height / 2 - 55, 10, 0, Math.PI * 2);
        ctx.arc(canvas.width / 2 + 25, canvas.height / 2 - 55, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2 - 30, 35, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.strokeStyle = "#333";
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = "white";
        ctx.font = "bold 24px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Test User - Sarah", canvas.width / 2, canvas.height / 2 + 80);
        ctx.font = "16px sans-serif";
        ctx.fillText("Simulated Peer Connection", canvas.width / 2, canvas.height / 2 + 110);
        ctx.fillText("🙏 Faith • ❤️ Community • 🌟 Growth", canvas.width / 2, canvas.height / 2 + 140);

        hue = (hue + 0.5) % 360;
        requestAnimationFrame(drawTestPattern);
      };
      drawTestPattern();

      const testStream = canvas.captureStream(30);
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = testStream;
      }

      toast({
        title: "Test Mode Active",
        description: "Connected to simulated test user 'Sarah'",
      });
    }, 1500);
  }, [chatMode, currentUserId, startLocalCamera, toast, isTestMode]);

  useEffect(() => {
    checkVerification();
  }, []);

  const checkVerification = () => {
    if (!isAuthenticated()) {
      navigate("/auth");
      return;
    }
    const stored = getStoredUser();
    if (stored) setCurrentUserId(stored.id);
  };

  const findMatch = useCallback(async () => {
    setIsSearching(true);

    try {
      let userId = currentUserId;

      if (!userId) {
        if (!isAuthenticated()) {
          navigate("/auth");
          return;
        }
        const stored = getStoredUser();
        userId = stored?.id ?? null;
      }

      if (!userId) return;

      const blockedIds = await fetchBlockedUserIds(userId);

      let matchedUserId: string | null = null;
      let matchReason = "";

      try {
        const smartMatchResult = await invokeSmartMatch(blockedIds);
        if (smartMatchResult.match) {
          matchedUserId = smartMatchResult.match;
          matchReason = smartMatchResult.reasons?.join(", ") || "Compatible match";
          console.log("[RandomChat] Smart match found:", matchedUserId, "Reasons:", matchReason);
        }
      } catch (smartError) {
        console.log("[RandomChat] Smart matching unavailable, using random match");
      }

      if (!matchedUserId) {
        const availableUserIds = await fetchAvailableProfileUserIds(userId);
        const filteredUsers = availableUserIds.filter((id) => !blockedIds.includes(id));

        if (filteredUsers.length === 0) {
          setShowNoUsersNotification(true);
          toast({
            title: "No Users Available",
            description: "Waiting for other believers to join...",
          });
          setTimeout(() => setIsSearching(false), 3000);
          return;
        }

        matchedUserId = filteredUsers[Math.floor(Math.random() * filteredUsers.length)];
        matchReason = "Random match";
      }

      const session = await createChatSession(userId, matchedUserId, chatMode);

      setCurrentSession(session);

      if (chatMode === "video") {
        const localStream = await webrtc.startLocalStream(true);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = localStream;
        }

        await webrtc.connect({
          sessionId: session.id,
          localUserId: userId,
          remoteUserId: matchedUserId,
          isInitiator: true,
          onRemoteStream: handleRemoteStream,
          onConnectionStateChange: handleConnectionStateChange,
        });
      }

      toast({
        title: "Match Found!",
        description: matchReason ? `Connected: ${matchReason}` : "Connecting to user...",
      });
    } catch (error) {
      console.error("Error finding match:", error);
      toast({
        title: "Error",
        description: "Failed to find a match. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  }, [
    currentUserId,
    chatMode,
    navigate,
    toast,
    webrtc,
    handleRemoteStream,
    handleConnectionStateChange,
  ]);

  const endSession = useCallback(async () => {
    if (currentSession && !isTestMode) {
      await endChatSession(currentSession.id);
    }

    webrtc.cleanup();

    if (remoteVideoRef.current?.srcObject) {
      const stream = remoteVideoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      remoteVideoRef.current.srcObject = null;
    }

    setCurrentSession(null);
    setMessages([]);
    setPeerConnectionState("new");
    setIsTestMode(false);

    if (chatMode === "video") {
      void startLocalCamera();
    }
  }, [currentSession, isTestMode, webrtc, chatMode, startLocalCamera]);

  const nextUser = useCallback(async () => {
    await endSession();
    if (isTestMode) {
      await startTestMode();
    } else {
      await findMatch();
    }
  }, [endSession, isTestMode, startTestMode, findMatch]);

  const toggleVideo = useCallback(() => {
    const newState = !isVideoEnabled;
    setIsVideoEnabled(newState);
    webrtc.toggleVideo(newState);
  }, [isVideoEnabled, webrtc]);

  const toggleAudio = useCallback(() => {
    const newState = !isAudioEnabled;
    setIsAudioEnabled(newState);
    webrtc.toggleAudio(newState);
  }, [isAudioEnabled, webrtc]);

  const handleReport = useCallback(async () => {
    if (!currentSession || !reportReason) return;

    const user = getStoredUser();
    if (!user) return;

    const reportedUserId =
      currentSession.user1_id === user.id
        ? currentSession.user2_id
        : currentSession.user1_id;

    const { error } = await createChatReport({
      reporterId: user.id,
      reportedId: reportedUserId,
      sessionId: currentSession.id,
      reason: reportReason,
      description: reportDescription,
    });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to submit report",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Report Submitted",
        description: "Thank you for helping keep our community safe",
      });
      setShowReportDialog(false);
      setReportReason("");
      setReportDescription("");
    }
  }, [currentSession, reportReason, reportDescription, toast]);

  const handleBlock = useCallback(async () => {
    if (!currentSession) return;

    const user = getStoredUser();
    if (!user) return;

    const blockedUserId =
      currentSession.user1_id === user.id
        ? currentSession.user2_id
        : currentSession.user1_id;

    const { error } = await blockUserDuringChat({
      blockerId: user.id,
      blockedId: blockedUserId,
    });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to block user",
        variant: "destructive",
      });
    } else {
      toast({
        title: "User Blocked",
        description: "You won't be matched with this user again",
      });
      await nextUser();
    }
  }, [currentSession, toast, nextUser]);

  const sendMessage = useCallback(async () => {
    if (!messageInput.trim() || !currentSession) return;

    const user = getStoredUser();
    if (!user) return;

    const { error } = await sendChatMessage({
      sessionId: currentSession.id,
      senderId: user.id,
      message: messageInput,
    });

    if (!error) {
      setMessageInput("");
    }
  }, [messageInput, currentSession]);

  useEffect(() => {
    if (!currentSession) return;

    return subscribeToChatMessages(currentSession.id, (message) => {
      setMessages((prev) => [...prev, message]);
    });
  }, [currentSession]);

  const getConnectionStatusBadge = useCallback(() => {
    const statusMap: Record<
      string,
      { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
    > = {
      new: { label: "Initializing...", variant: "secondary" },
      connecting: { label: "Connecting...", variant: "secondary" },
      connected: { label: "Connected", variant: "default" },
      disconnected: { label: "Disconnected", variant: "destructive" },
      failed: { label: "Connection Failed", variant: "destructive" },
      closed: { label: "Closed", variant: "outline" },
    };

    return statusMap[peerConnectionState] || {
      label: peerConnectionState,
      variant: "secondary" as const,
    };
  }, [peerConnectionState]);

  return {
    chatMode,
    isSearching,
    currentSession,
    currentUserId,
    isVideoEnabled,
    isAudioEnabled,
    showReportDialog,
    setShowReportDialog,
    reportReason,
    setReportReason,
    reportDescription,
    setReportDescription,
    messages,
    messageInput,
    setMessageInput,
    peerConnectionState,
    showInvitePanel,
    setShowInvitePanel,
    inviteSearch,
    setInviteSearch,
    showCameraPermission,
    setShowCameraPermission,
    showNoUsersNotification,
    setShowNoUsersNotification,
    localVideoRef,
    remoteVideoRef,
    navigate,
    toast,
    handleCameraPermission,
    findMatch,
    nextUser,
    toggleVideo,
    toggleAudio,
    handleReport,
    handleBlock,
    sendMessage,
    getConnectionStatusBadge,
  };
}
