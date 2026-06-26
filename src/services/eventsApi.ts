import { supabase } from "@/integrations/supabase/client";

export interface ActivityCategory {
  id: string;
  name: string;
  slug: string;
  color: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  location_name: string;
  event_date: string;
  duration_minutes: number;
  max_participants: number | null;
  is_public: boolean;
  require_id_verification: boolean;
  image_url: string | null;
  category_id: string;
  activity_categories: {
    name: string;
    icon: string;
    color: string;
  };
  event_rsvps: Array<{ status: string }>;
}

export interface NewEventInput {
  title: string;
  description: string;
  category_id: string;
  location_name: string;
  location_address: string;
  event_date: string;
  event_time: string;
  duration_minutes: string;
  max_participants: string;
  is_public: boolean;
  require_id_verification: boolean;
}

export async function fetchUpcomingEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from("events")
    .select(`
      *,
      activity_categories (name, icon, color),
      event_rsvps (status)
    `)
    .eq("status", "upcoming")
    .gte("event_date", new Date().toISOString())
    .order("event_date", { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function fetchActivityCategories(): Promise<ActivityCategory[]> {
  const { data, error } = await supabase
    .from("activity_categories")
    .select("*")
    .order("name");

  if (error) throw error;
  return data || [];
}

export async function createEvent(userId: string, formData: NewEventInput): Promise<void> {
  const eventDateTime = new Date(`${formData.event_date}T${formData.event_time}`);

  const { error } = await supabase.from("events").insert({
    creator_id: userId,
    title: formData.title,
    description: formData.description,
    category_id: formData.category_id,
    location_name: formData.location_name,
    location_address: formData.location_address || null,
    event_date: eventDateTime.toISOString(),
    duration_minutes: parseInt(formData.duration_minutes),
    max_participants: formData.max_participants ? parseInt(formData.max_participants) : null,
    is_public: formData.is_public,
    require_id_verification: formData.require_id_verification,
  });

  if (error) throw error;
}
