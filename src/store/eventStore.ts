/**
 * Central Zustand store — single source of truth for the entire platform.
 * Powers Participant, Judge, and Organizer views with live state updates.
 */
import { create } from "zustand";

// ─── Types ────────────────────────────────────────────────────────────────────

export type Role = "PARTICIPANT" | "JUDGE" | "ORGANIZER";
export type SubmissionStatus = "Pending" | "Evaluated";
export type CheckInStatus = "Registered" | "Checked In";

export interface Participant {
  id: string;
  name: string;
  email: string;
  role: string;        // e.g. "Frontend Dev", "AI Researcher"
  skills: string[];
  checkIn: CheckInStatus;
  teamId?: string;
  img?: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  urgent: boolean;
}

export interface Submission {
  id: string;
  team: string;
  track: string;
  status: SubmissionStatus;
  score?: number;
  feedback?: string;
  repo: string;
}

export interface LeaderboardEntry {
  rank: number;
  team: string;
  track: string;
  score: number;
}

// ─── Initial Data ─────────────────────────────────────────────────────────────

const INITIAL_PARTICIPANTS: Participant[] = [
  { id: "p1", name: "Sarah Connor",   email: "sarah@ai.dev",     role: "AI Researcher",   skills: ["Python","PyTorch"],      checkIn: "Checked In" },
  { id: "p2", name: "John Doe",       email: "john@backend.io",  role: "Backend Dev",     skills: ["Node.js","Postgres"],    checkIn: "Registered" },
  { id: "p3", name: "Emily Chen",     email: "emily@design.co",  role: "Product Designer",skills: ["Figma","CSS"],           checkIn: "Checked In" },
  { id: "p4", name: "Michael Smith",  email: "mike@web.dev",     role: "Frontend Dev",    skills: ["React","Tailwind"],      checkIn: "Registered" },
  { id: "p5", name: "Priya Sharma",   email: "priya@ml.ai",      role: "ML Engineer",     skills: ["TensorFlow","Python"],   checkIn: "Checked In" },
  { id: "p6", name: "Alex Rivera",    email: "alex@fullstack.io",role: "Full Stack Eng",  skills: ["Next.js","Prisma"],      checkIn: "Registered" },
];

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  { id: "a1", title: "Venue Change: Opening Ceremony",  body: "Moved to the Main Auditorium, 2nd floor.", timestamp: "10 mins ago", urgent: true  },
  { id: "a2", title: "Registration is now open",        body: "Check in with your QR code at the front desk before 10 AM.", timestamp: "2 hrs ago", urgent: false },
];

const INITIAL_SUBMISSIONS: Submission[] = [
  { id: "s1", team: "Neural Knights",   track: "AI Agents",    status: "Pending",   repo: "github.com/neural-knights/agent"       },
  { id: "s2", team: "Data Miners",      track: "Data Science", status: "Pending",   repo: "github.com/data-miners/model"          },
  { id: "s3", team: "Byte Busters",     track: "Web3",         status: "Evaluated", score: 96.2, repo: "github.com/byte-busters/defi" },
  { id: "s4", team: "Prompt Engineers", track: "AI Agents",    status: "Evaluated", score: 95.8, repo: "github.com/prompt-engineers/core" },
  { id: "s5", team: "Cloud Surfers",    track: "Cloud Native", status: "Evaluated", score: 89.0, repo: "github.com/cloud-surfers/app"  },
];

function buildLeaderboard(submissions: Submission[]): LeaderboardEntry[] {
  return submissions
    .filter((s) => s.status === "Evaluated" && s.score !== undefined)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .map((s, i) => ({ rank: i + 1, team: s.team, track: s.track, score: s.score! }));
}

// ─── Store ────────────────────────────────────────────────────────────────────

interface EventStore {
  /* Auth / role */
  activeRole: Role;
  setRole: (r: Role) => void;

  /* Participants */
  participants: Participant[];
  registerParticipant: (name: string, email: string, role: string, skills: string[]) => string; // returns new id
  checkInParticipant: (id: string) => void;
  invited: string[];
  toggleInvite: (id: string) => void;

  /* Announcements */
  announcements: Announcement[];
  pushAnnouncement: (title: string, body: string, urgent: boolean) => void;

  /* Judging */
  submissions: Submission[];
  submitScore: (id: string, score: number, feedback: string) => void;

  /* Leaderboard (derived) */
  leaderboard: LeaderboardEntry[];
}

export const useEventStore = create<EventStore>((set) => ({
  activeRole: "PARTICIPANT",
  setRole: (r) => set({ activeRole: r }),

  participants: INITIAL_PARTICIPANTS,
  invited: [],

  registerParticipant: (name, email, role, skills) => {
    const id = `p${Date.now()}`;
    set((s) => ({
      participants: [
        ...s.participants,
        { id, name, email, role, skills, checkIn: "Registered" },
      ],
    }));
    return id;
  },

  checkInParticipant: (id) =>
    set((s) => ({
      participants: s.participants.map((p) =>
        p.id === id ? { ...p, checkIn: "Checked In" } : p
      ),
    })),

  toggleInvite: (id) =>
    set((s) => ({
      invited: s.invited.includes(id)
        ? s.invited.filter((i) => i !== id)
        : [...s.invited, id],
    })),

  announcements: INITIAL_ANNOUNCEMENTS,
  pushAnnouncement: (title, body, urgent) =>
    set((s) => ({
      announcements: [
        { id: `a${Date.now()}`, title, body, timestamp: "Just now", urgent },
        ...s.announcements,
      ],
    })),

  submissions: INITIAL_SUBMISSIONS,
  leaderboard: buildLeaderboard(INITIAL_SUBMISSIONS),

  submitScore: (id, score, feedback) =>
    set((s) => {
      const updated = s.submissions.map((sub) =>
        sub.id === id ? { ...sub, status: "Evaluated" as SubmissionStatus, score, feedback } : sub
      );
      return { submissions: updated, leaderboard: buildLeaderboard(updated) };
    }),
}));
