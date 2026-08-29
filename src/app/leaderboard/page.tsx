"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Trophy, TrendingUp, Medal, TrendingDown, Minus, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useEventStore } from "@/store/eventStore";

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.08, type: "spring", stiffness: 120, damping: 14 },
  }),
  exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
};

export default function LeaderboardPage() {
  const { leaderboard, submissions } = useEventStore();
  const pendingCount = submissions.filter((s) => s.status === "Pending").length;
  const evaluatedCount = submissions.filter((s) => s.status === "Evaluated").length;
  const progress = submissions.length > 0 ? Math.round((evaluatedCount / submissions.length) * 100) : 0;

  const topTeam = leaderboard[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 md:p-8 space-y-8 max-w-5xl mx-auto w-full"
    >
      {/* Hero */}
      <div className="flex flex-col items-center text-center space-y-4 mb-8">
        <motion.div
          animate={{ rotate: [0, -8, 8, -4, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 4 }}
          className="p-3 bg-primary/10 rounded-full"
        >
          <Trophy className="h-12 w-12 text-primary" />
        </motion.div>
        <h1 className="text-4xl font-extrabold tracking-tight">Live Leaderboard</h1>
        <p className="text-muted-foreground max-w-2xl text-lg">
          Rankings update automatically as judges submit evaluations.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-primary text-primary-foreground border-none shadow-xl shadow-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Medal className="mr-2 h-5 w-5 text-yellow-300" /> 1st Place
            </CardTitle>
          </CardHeader>
          <CardContent>
            {topTeam ? (
              <>
                <p className="text-3xl font-bold">{topTeam.team}</p>
                <p className="opacity-90 mt-1">{topTeam.score.toFixed(1)} Points</p>
              </>
            ) : (
              <p className="text-lg opacity-70 italic">No scores yet</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-muted-foreground flex items-center">
              <Users className="mr-2 h-4 w-4" /> Submissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{evaluatedCount} / {submissions.length}</p>
            <p className="text-sm text-muted-foreground mt-1">evaluated</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-muted-foreground">Judging Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{progress}%</p>
            <div className="w-full bg-secondary h-2 mt-3 rounded-full overflow-hidden">
              <motion.div
                className="bg-primary h-full rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 60, damping: 20 }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Current Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          {leaderboard.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No teams evaluated yet. Head over to the <a href="/judging" className="text-primary underline">Judging Portal</a> to submit scores.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Rank</TableHead>
                  <TableHead>Team</TableHead>
                  <TableHead>Track</TableHead>
                  <TableHead className="text-right">Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence>
                  {leaderboard.map((row, i) => (
                    <motion.tr
                      key={row.team}
                      custom={i}
                      variants={rowVariants}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      layout
                      className="border-b transition-colors hover:bg-muted/50"
                    >
                      <TableCell className="font-medium">
                        {row.rank === 1 ? (
                          <Badge className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold">🥇 1st</Badge>
                        ) : row.rank === 2 ? (
                          <Badge className="bg-slate-400 hover:bg-slate-500 text-black font-bold">🥈 2nd</Badge>
                        ) : row.rank === 3 ? (
                          <Badge className="bg-amber-700 hover:bg-amber-800 text-white font-bold">🥉 3rd</Badge>
                        ) : (
                          <span className="text-muted-foreground">#{row.rank}</span>
                        )}
                      </TableCell>
                      <TableCell className="font-semibold">{row.team}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{row.track}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono text-lg font-bold text-primary">
                        {row.score.toFixed(1)}
                      </TableCell>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
