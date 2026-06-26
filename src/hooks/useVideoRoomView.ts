import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useGroupWebRTC } from "@/hooks/useGroupWebRTC";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type ConferenceRoom,
  fetchConferenceRoom,
  updateRoomParticipants,
} from "@/services/videoRoomsApi";

export function useVideoRoomView(roomId: string | undefined) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const webrtc = useGroupWebRTC();

  const [room, setRoom] = useState<ConferenceRoom | null>(null);
  const roomRef = useRef<ConferenceRoom | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [isJoining, setIsJoining] = useState(true);
  const [participantStreams, setParticipantStreams] = useState<
    Map<string, MediaStream>
  >(new Map());

  const localVideoRef = useRef<HTMLVideoElement>(null);

  const handleParticipantJoined = useCallback(
    (userId: string, stream: MediaStream) => {
      console.log("[VideoRoomView] Participant joined:", userId);
      setParticipantStreams((prev) => {
        const updated = new Map(prev);
        updated.set(userId, stream);
        return updated;
      });
      toast({
        title: "Participant Joined",
        description: "A new participant has joined the room.",
      });
    },
    [toast]
  );

  const handleParticipantLeft = useCallback((userId: string) => {
    console.log("[VideoRoomView] Participant left:", userId);
    setParticipantStreams((prev) => {
      const updated = new Map(prev);
      updated.delete(userId);
      return updated;
    });
  }, []);

  const joinRoom = useCallback(
    async (userId: string) => {
      if (!roomId) return;

      try {
        const localStream = await webrtc.startLocalStream(true);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = localStream;
        }

        await webrtc.joinRoom({
          roomId,
          localUserId: userId,
          onParticipantJoined: handleParticipantJoined,
          onParticipantLeft: handleParticipantLeft,
        });

        const currentParticipants = roomRef.current?.participants || [];
        if (!currentParticipants.includes(userId)) {
          await updateRoomParticipants(roomId, [
            ...currentParticipants,
            userId,
          ]);
        }

        setIsJoining(false);

        toast({
          title: "Joined Room",
          description: `Welcome to ${roomRef.current?.name}`,
        });
      } catch (error) {
        console.error("Error joining room:", error);
        toast({
          title: "Error",
          description:
            "Failed to join the room. Please check your camera/microphone permissions.",
          variant: "destructive",
        });
      }
    },
    [roomId, webrtc, handleParticipantJoined, handleParticipantLeft, toast]
  );

  useEffect(() => {
    const checkAuthAndLoadRoom = async () => {
      const userId = await getCurrentUserId();
      if (!userId) {
        navigate("/auth");
        return;
      }

      setCurrentUserId(userId);

      if (!roomId) return;

      const roomData = await fetchConferenceRoom(roomId);

      if (!roomData) {
        toast({
          title: "Room Not Found",
          description: "This video room doesn't exist.",
          variant: "destructive",
        });
        navigate("/video-rooms");
        return;
      }

      roomRef.current = roomData;
      setRoom(roomData);

      if (roomData.password) {
        setShowPasswordDialog(true);
      } else {
        void joinRoom(userId);
      }
    };

    void checkAuthAndLoadRoom();
  }, [roomId, navigate, toast, joinRoom]);

  const handlePasswordSubmit = useCallback(async () => {
    if (!room || !currentUserId) return;

    if (passwordInput === room.password) {
      setShowPasswordDialog(false);
      void joinRoom(currentUserId);
    } else {
      toast({
        title: "Incorrect Password",
        description: "Please enter the correct room password.",
        variant: "destructive",
      });
    }
  }, [room, currentUserId, passwordInput, joinRoom, toast]);

  const leaveRoom = useCallback(async () => {
    await webrtc.leaveRoom();

    if (roomId && currentUserId && room) {
      await updateRoomParticipants(
        roomId,
        (room.participants || []).filter((p) => p !== currentUserId)
      );
    }

    navigate("/video-rooms");
  }, [webrtc, roomId, currentUserId, room, navigate]);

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

  const getGridClass = useCallback(() => {
    const count = participantStreams.size + 1;
    if (count <= 1) return "grid-cols-1";
    if (count <= 2) return "grid-cols-2";
    if (count <= 4) return "grid-cols-2";
    if (count <= 6) return "grid-cols-3";
    return "grid-cols-4";
  }, [participantStreams.size]);

  return {
    room,
    currentUserId,
    isVideoEnabled,
    isAudioEnabled,
    showPasswordDialog,
    setShowPasswordDialog,
    passwordInput,
    setPasswordInput,
    isJoining,
    participantStreams,
    localVideoRef,
    handlePasswordSubmit,
    leaveRoom,
    toggleVideo,
    toggleAudio,
    getGridClass,
    navigate,
  };
}
