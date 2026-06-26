import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type ConferenceRoom,
  fetchActiveRooms,
  createConferenceRoom,
  subscribeToRoomChanges,
} from "@/services/videoRoomsApi";

export function useVideoRooms() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [rooms, setRooms] = useState<ConferenceRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [creating, setCreating] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [newRoomName, setNewRoomName] = useState("");
  const [newRoomPassword, setNewRoomPassword] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [maxParticipants, setMaxParticipants] = useState(10);

  const loadRooms = useCallback(async () => {
    try {
      const data = await fetchActiveRooms();
      setRooms(data);
    } catch (error) {
      console.error("Error loading rooms:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const checkAuth = useCallback(async () => {
    const userId = await getCurrentUserId();
    setCurrentUserId(userId);
  }, []);

  useEffect(() => {
    void checkAuth();
    void loadRooms();

    const unsubscribe = subscribeToRoomChanges(() => {
      void loadRooms();
    });

    return unsubscribe;
  }, [checkAuth, loadRooms]);

  const createRoom = useCallback(async () => {
    if (!currentUserId) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to create a room.",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    if (!newRoomName.trim()) {
      toast({
        title: "Room Name Required",
        description: "Please enter a name for your room.",
        variant: "destructive",
      });
      return;
    }

    setCreating(true);
    try {
      const data = await createConferenceRoom({
        name: newRoomName.trim(),
        hostId: currentUserId,
        password: isPrivate ? newRoomPassword : null,
        maxParticipants,
        participants: [currentUserId],
      });

      toast({
        title: "Room Created",
        description: "Your video room has been created.",
      });

      setShowCreateDialog(false);
      setNewRoomName("");
      setNewRoomPassword("");
      setIsPrivate(false);

      navigate(`/video-rooms/${data.id}`);
    } catch (error) {
      console.error("Error creating room:", error);
      toast({
        title: "Error",
        description: "Failed to create room. Please try again.",
        variant: "destructive",
      });
    } finally {
      setCreating(false);
    }
  }, [
    currentUserId,
    newRoomName,
    isPrivate,
    newRoomPassword,
    maxParticipants,
    navigate,
    toast,
  ]);

  const joinRoom = useCallback(
    (roomId: string) => {
      if (!currentUserId) {
        toast({
          title: "Sign In Required",
          description: "Please sign in to join a room.",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }
      navigate(`/video-rooms/${roomId}`);
    },
    [currentUserId, navigate, toast]
  );

  const filteredRooms = useMemo(
    () =>
      rooms.filter((room) =>
        room.name.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [rooms, searchQuery]
  );

  return {
    searchQuery,
    setSearchQuery,
    rooms: filteredRooms,
    loading,
    showCreateDialog,
    setShowCreateDialog,
    creating,
    newRoomName,
    setNewRoomName,
    newRoomPassword,
    setNewRoomPassword,
    isPrivate,
    setIsPrivate,
    maxParticipants,
    setMaxParticipants,
    createRoom,
    joinRoom,
  };
}
