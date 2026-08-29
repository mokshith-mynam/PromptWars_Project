"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Link as LinkIcon, Star, ClipboardCheck } from "lucide-react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useEventStore } from "@/store/eventStore";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, type: "spring", stiffness: 120, damping: 14 },
  }),
};

export default function JudgingPortal() {
  const { submissions, submitScore } = useEventStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const pendingCount = submissions.filter((s) => s.status === "Pending").length;
  const evaluatedCount = submissions.filter((s) => s.status === "Evaluated").length;
  const progress = Math.round((evaluatedCount / submissions.length) * 100);

  const handleSubmit = (id: string) => {
    const parsed = parseFloat(score);
    if (isNaN(parsed) || parsed < 1 || parsed > 100) {
      setError("Please enter a valid score between 1 and 100.");
      return;
    }
    submitScore(id, parsed, feedback);
    setOpenId(null);
    setScore("");
    setFeedback("");
    setError("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto w-full"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Judging Portal</h1>
          <p className="text-muted-foreground mt-1">Review submissions and submit scores. Evaluated submissions appear instantly on the Leaderboard.</p>
        </div>
        <div className="flex gap-4">
          <Card className="px-4 py-2 border-primary/20 bg-primary/5">
            <p className="text-sm font-semibold text-primary">Pending</p>
            <p className="text-2xl font-bold">{pendingCount}</p>
          </Card>
          <Card className="px-4 py-2 border-muted bg-accent/20">
            <p className="text-sm font-semibold text-muted-foreground">Evaluated</p>
            <p className="text-2xl font-bold">{evaluatedCount}</p>
          </Card>
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Overall judging progress</span>
          <span className="font-semibold text-foreground">{progress}%</span>
        </div>
        <div className="w-full bg-secondary h-3 rounded-full overflow-hidden">
          <motion.div
            className="bg-primary h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
          />
        </div>
      </div>

      {/* Submission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {submissions.map((sub, i) => (
            <motion.div
              key={sub.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="show"
              layout
            >
              <Card className={`h-full flex flex-col ${sub.status === "Evaluated" ? "opacity-70" : "border-primary/20 shadow-lg shadow-primary/5"}`}>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant={sub.status === "Evaluated" ? "secondary" : "default"}>
                      {sub.status === "Evaluated" ? (
                        <><CheckCircle2 className="mr-1 h-3 w-3" /> Evaluated</>
                      ) : (
                        <><AlertCircle className="mr-1 h-3 w-3" /> Pending</>
                      )}
                    </Badge>
                    {sub.status === "Evaluated" && sub.score !== undefined && (
                      <Badge variant="outline" className="border-green-500 text-green-400">
                        <Star className="mr-1 h-3 w-3 fill-current" /> {sub.score.toFixed(1)}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{sub.team}</CardTitle>
                  <CardDescription>{sub.track} Track</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <a
                    href={`https://${sub.repo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-400 hover:underline flex items-center"
                  >
                    <LinkIcon className="mr-1 h-3 w-3" /> {sub.repo}
                  </a>
                  {sub.feedback && (
                    <p className="text-xs text-muted-foreground mt-3 italic border-l-2 border-primary/30 pl-3">
                      &ldquo;{sub.feedback}&rdquo;
                    </p>
                  )}
                </CardContent>
                <CardFooter>
                  {sub.status === "Pending" ? (
                    <Dialog
                      open={openId === sub.id}
                      onOpenChange={(open) => {
                        if (!open) { setOpenId(null); setScore(""); setFeedback(""); setError(""); }
                        else setOpenId(sub.id);
                      }}
                    >
                      <DialogTrigger asChild>
                        <Button className="w-full">
                          <ClipboardCheck className="mr-2 h-4 w-4" /> Evaluate Submission
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[460px]">
                        <DialogHeader>
                          <DialogTitle>Evaluate — {sub.team}</DialogTitle>
                          <DialogDescription>
                            Submit your score (1–100) and optional feedback. This will immediately update the Live Leaderboard.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="space-y-1">
                            <label className="text-sm font-medium">Score (1 – 100)</label>
                            <Input
                              type="number"
                              placeholder="e.g. 87"
                              value={score}
                              onChange={(e) => { setScore(e.target.value); setError(""); }}
                              min="1"
                              max="100"
                            />
                            {error && <p className="text-xs text-red-500">{error}</p>}
                          </div>
                          <div className="space-y-1">
                            <label className="text-sm font-medium">Feedback <span className="text-muted-foreground">(optional)</span></label>
                            <Input
                              type="text"
                              placeholder="Brief comment for the team..."
                              value={feedback}
                              onChange={(e) => setFeedback(e.target.value)}
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setOpenId(null)}>Cancel</Button>
                          <Button onClick={() => handleSubmit(sub.id)}>Submit Score</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <Button variant="secondary" className="w-full" disabled>
                      <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" /> Score Submitted
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
