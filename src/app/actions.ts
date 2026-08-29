"use server";

import { revalidatePath } from "next/cache";

// In a full production environment, we would use Prisma here:
// import { PrismaClient } from "@prisma/client";
// const prisma = new PrismaClient();

// Mock database for the interactive prototype
const mockLeaderboard = [
  { rank: 1, team: "Neural Knights", score: 98.5, track: "AI Agents", trend: "up" },
  { rank: 2, team: "Byte Busters", score: 96.2, track: "Web3", trend: "same" },
  { rank: 3, team: "Prompt Engineers", score: 95.8, track: "AI Agents", trend: "up" },
  { rank: 4, team: "Data Miners", score: 91.4, track: "Data Science", trend: "down" },
  { rank: 5, team: "Cloud Surfers", score: 89.0, track: "Cloud Native", trend: "same" },
];

export async function getLeaderboard() {
  // Simulate DB latency
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  // return prisma.score.groupBy(...)
  return mockLeaderboard;
}

export async function submitScore(teamId: string, score: number) {
  // In production:
  // await prisma.score.create({ data: { teamId, points: score, judgeId: ... } });
  
  console.log(`Score ${score} submitted for team ${teamId}`);
  
  // Revalidate the leaderboard and judging pages to reflect the new score in real-time
  revalidatePath("/leaderboard");
  revalidatePath("/judging");
  
  return { success: true };
}
