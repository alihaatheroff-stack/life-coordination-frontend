import { supabase } from "@/integrations/supabase/client";

export interface ConferenceRoom {
  id: string;
  name: string;
  host_id: string;
  password: string | null;
  max_participants: number;
  participants: string[];
  started_at: string;
}

export interface CreateRoomInput {
  name: string;
  hostId: string;
  password: string | null;
  maxParticipants: number;
  participants: string[];
}

export async function fetchActiveRooms(): Promise<ConferenceRoom[]> {
  const { data, error } = await supabase
    .from("conference_rooms")
    .select("*")
    .is("ended_at", null)
    .order("started_at", { ascending: false });

  if (error) throw error;
  return (data as unknown as ConferenceRoom[]) || [];
}

export async function createConferenceRoom(
  input: CreateRoomInput
): Promise<ConferenceRoom> {
  const { data, error } = await supabase
    .from("conference_rooms")
    .insert({
      name: input.name,
      host_id: input.hostId,
      password: input.password,
      max_participants: input.maxParticipants,
      participants: input.participants,
    })
    .select()
    .single();

  if (error) throw error;
  return data as unknown as ConferenceRoom;
}

export async function fetchConferenceRoom(
  roomId: string
): Promise<ConferenceRoom | null> {
  const { data, error } = await supabase
    .from("conference_rooms")
    .select("*")
    .eq("id", roomId)
    .single();

  if (error) return null;
  return data as unknown as ConferenceRoom;
}

export async function updateRoomParticipants(
  roomId: string,
  participants: string[]
): Promise<void> {
  const { error } = await supabase
    .from("conference_rooms")
    .update({ participants })
    .eq("id", roomId);

  if (error) throw error;
}

export function subscribeToRoomChanges(onChange: () => void): () => void {
  const channel = supabase
    .channel("video-rooms-list")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "conference_rooms",
      },
      () => {
        onChange();
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
