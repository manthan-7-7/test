import { supabase } from "./supabase";

export interface Ticket {
  id: string;
  sender: string;
  senderEmail: string;
  role: "student" | "teacher";
  category: string;
  desc: string;
  date: string;
  status: "Pending Audit" | "Resolved";
}

export const DEFAULT_TICKETS: Ticket[] = [
  {
    id: "t-1",
    sender: "Dr. Elena Vance",
    senderEmail: "elena.vance@vedaleo.com",
    role: "teacher",
    category: "Technical Glitch",
    desc: "Interactive whiteboard canvas does not clear completely on mobile browsers.",
    date: "May 29, 2026",
    status: "Pending Audit"
  },
  {
    id: "t-2",
    sender: "Mikhail Volkov",
    senderEmail: "mikhail.volkov@vedaleo.com",
    role: "teacher",
    category: "Roster Issue",
    desc: "Grade 11 - STEM B classroom syllabus requires additional module logs.",
    date: "May 28, 2026",
    status: "Resolved"
  }
];

const LOCAL_STORAGE_KEY = "vedaleo_support_tickets";

// Helper to get local storage safe data
function getLocalTickets(): Ticket[] {
  if (typeof window === "undefined") return DEFAULT_TICKETS;
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_TICKETS));
    return DEFAULT_TICKETS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return DEFAULT_TICKETS;
  }
}

// Helper to set local storage
function setLocalTickets(tickets: Ticket[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tickets));
}

// 1. GET ALL TICKETS
export async function getTickets(): Promise<Ticket[]> {
  try {
    // Attempt to query Supabase tickets table
    const { data, error } = await supabase
      .from("support_tickets")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) {
      // If error (e.g. table not found), fallback to localStorage
      return getLocalTickets();
    }

    return data as Ticket[];
  } catch (err) {
    // Graceful fallback to localStorage on any network/configuration error
    return getLocalTickets();
  }
}

// 2. ADD A TICKET
export async function addTicket(ticketData: Omit<Ticket, "id" | "date" | "status">): Promise<Ticket> {
  const newId = "ticket-" + Math.random().toString(36).substring(2, 11);
  const formattedDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const newTicket: Ticket = {
    ...ticketData,
    id: newId,
    date: formattedDate,
    status: "Pending Audit"
  };

  try {
    // Try to insert in Supabase
    const { data, error } = await supabase
      .from("support_tickets")
      .insert({
        id: newId,
        sender: newTicket.sender,
        sender_email: newTicket.senderEmail,
        role: newTicket.role,
        category: newTicket.category,
        desc: newTicket.desc,
        date: newTicket.date,
        status: newTicket.status
      })
      .select()
      .single();

    // If Supabase fails or doesn't have support_tickets table, update localStorage as backup
    if (error || !data) {
      const local = getLocalTickets();
      local.unshift(newTicket);
      setLocalTickets(local);
      return newTicket;
    }

    // Sync localStorage
    const local = getLocalTickets();
    local.unshift(data as unknown as Ticket);
    setLocalTickets(local);
    return data as unknown as Ticket;
  } catch (err) {
    // Fallback save in localStorage
    const local = getLocalTickets();
    local.unshift(newTicket);
    setLocalTickets(local);
    return newTicket;
  }
}

// 3. RESOLVE A TICKET
export async function resolveTicket(id: string): Promise<boolean> {
  try {
    // Try to resolve in Supabase
    await supabase
      .from("support_tickets")
      .update({ status: "Resolved" })
      .eq("id", id);
  } catch (err) {
    // ignore, fallback resolves locally
  }

  // Update localStorage either way
  const local = getLocalTickets();
  const index = local.findIndex((t) => t.id === id);
  if (index !== -1) {
    local[index].status = "Resolved";
    setLocalTickets(local);
  }

  return true;
}

// 4. RESET TO DEFAULT TICKETS
export function resetTicketsToDefault() {
  if (typeof window === "undefined") return;
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_TICKETS));
}
