import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export interface SupportTicket {
  id: string;
  ticket_number: string;
  user_id: string;
  user_name: string | null;
  user_email: string;
  user_role: string;
  simulator_type: string | null;
  incident_id: string | null;
  selected_device: string | null;
  last_cli_command: string | null;
  screenshot_url: string | null;
  subject: string;
  description: string;
  category: string;
  severity: string;
  status: string;
  assigned_to: string | null;
  assigned_at: string | null;
  priority_auto: boolean;
  sla_response_due: string | null;
  sla_resolution_due: string | null;
  first_response_at: string | null;
  sla_breached: boolean;
  resolution_notes: string | null;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface TicketNote {
  id: string;
  ticket_id: string;
  author_id: string;
  content: string;
  is_internal: boolean;
  created_at: string;
}

export const useSupportTickets = () => {
  const { user, isAdmin } = useAuth();
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTickets = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await supabase
      .from("support_tickets")
      .select("*")
      .order("created_at", { ascending: false });
    setTickets((data as SupportTicket[]) || []);
    setLoading(false);
  }, [user?.id]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const createTicket = async (ticket: {
    subject: string;
    description: string;
    category: string;
    severity: string;
    simulator_type?: string;
    incident_id?: string;
    selected_device?: string;
    last_cli_command?: string;
    screenshot_url?: string;
  }) => {
    if (!user) return { error: "Not authenticated" };

    const { error } = await supabase.from("support_tickets").insert([{
      user_id: user.id,
      user_email: user.email || "",
      user_name: user.user_metadata?.full_name || user.email?.split("@")[0] || null,
      user_role: "student",
      ...ticket,
    }] as any);

    if (!error) await fetchTickets();
    return { error: error?.message || null };
  };

  const updateTicketStatus = async (ticketId: string, status: string, notes?: string) => {
    const updates: Record<string, unknown> = { status };
    if (status === "resolved") {
      updates.resolved_at = new Date().toISOString();
      if (notes) updates.resolution_notes = notes;
    }
    if (status === "in_progress" && isAdmin) {
      updates.first_response_at = new Date().toISOString();
      updates.assigned_to = user?.id;
      updates.assigned_at = new Date().toISOString();
    }

    const { error } = await supabase
      .from("support_tickets")
      .update(updates)
      .eq("id", ticketId);

    if (!error) await fetchTickets();
    return { error: error?.message || null };
  };

  const addNote = async (ticketId: string, content: string, isInternal = false) => {
    if (!user) return { error: "Not authenticated" };
    const { error } = await supabase.from("support_ticket_notes").insert({
      ticket_id: ticketId,
      author_id: user.id,
      content,
      is_internal: isInternal,
    });
    return { error: error?.message || null };
  };

  const fetchNotes = async (ticketId: string): Promise<TicketNote[]> => {
    const { data } = await supabase
      .from("support_ticket_notes")
      .select("*")
      .eq("ticket_id", ticketId)
      .order("created_at", { ascending: true });
    return (data as TicketNote[]) || [];
  };

  return { tickets, loading, createTicket, updateTicketStatus, addNote, fetchNotes, refetch: fetchTickets };
};
