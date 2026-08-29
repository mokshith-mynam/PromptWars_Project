"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Users, Bell, Scan, CheckCircle2, Send, BarChart3,
  AlertTriangle, UserCheck, Megaphone
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useEventStore } from "@/store/eventStore";

export default function OrganizerDashboard() {
  const { participants, checkInParticipant, announcements, pushAnnouncement, submissions, leaderboard } = useEventStore();

  // Scan simulation
  const [scanInput, setScanInput]   = useState("");
  const [scanResult, setScanResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [scanning, setScanning]     = useState(false);

  // Announcement form
  const [annTitle, setAnnTitle]   = useState("");
  const [annBody, setAnnBody]     = useState("");
  const [annUrgent, setAnnUrgent] = useState(false);

  // Stats
  const checkedIn    = participants.filter(p => p.checkIn === "Checked In").length;
  const registered   = participants.length;
  const evalCount    = submissions.filter(s => s.status === "Evaluated").length;
  const progress     = Math.round((evalCount / submissions.length) * 100);

  const handleScan = () => {
    if (!scanInput.trim()) return;
    setScanning(true);
    setTimeout(() => {
      // Try to match against registered participants by name or id
      const query = scanInput.toLowerCase();
      const found = participants.find(
        p => p.name.toLowerCase().includes(query) || p.id === query || p.email.toLowerCase() === query
          || scanInput.startsWith("EVENTPLATFORM::PARTICIPANT::")
      );
      if (found && found.checkIn === "Checked In") {
        setScanResult({ ok: true, msg: `${found.name} is already checked in ✓` });
      } else if (found) {
        checkInParticipant(found.id);
        setScanResult({ ok: true, msg: `${found.name} checked in successfully! 🎉` });
      } else if (scanInput.startsWith("EVENTPLATFORM::PARTICIPANT::")) {
        // QR from registration page — parse it
        const parts = scanInput.split("::");
        const pid = parts[2], pname = parts[3];
        const byId = participants.find(p => p.id === pid);
        if (byId) {
          checkInParticipant(byId.id);
          setScanResult({ ok: true, msg: `${byId.name} checked in via QR! 🎉` });
        } else {
          setScanResult({ ok: false, msg: `QR valid but participant (${pname}) not found in registry.` });
        }
      } else {
        setScanResult({ ok: false, msg: `No participant found for "${scanInput}". Please try again.` });
      }
      setScanning(false);
      setScanInput("");
    }, 800);
  };

  const handleAnnouncement = () => {
    if (!annTitle.trim() || !annBody.trim()) return;
    pushAnnouncement(annTitle.trim(), annBody.trim(), annUrgent);
    setAnnTitle(""); setAnnBody(""); setAnnUrgent(false);
  };

  return (
    <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
      className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto w-full">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Organizer Dashboard</h1>
          <p className="text-muted-foreground mt-1">PromptWars AI Hackathon 2026 — Full Control Panel</p>
        </div>
        <Badge className="bg-primary/20 text-primary border-primary/30 text-sm px-3 py-1">🎛 Admin View</Badge>
      </div>

      {/* Live Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:"Registered",    value: registered, icon: Users,     color:"text-blue-400"   },
          { label:"Checked In",    value: checkedIn,  icon: UserCheck, color:"text-green-400"  },
          { label:"Submissions",   value: submissions.length, icon: BarChart3, color:"text-purple-400" },
          { label:"Judging Done",  value: `${progress}%`, icon: CheckCircle2, color:"text-yellow-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="bg-card/60 backdrop-blur-sm border-primary/10">
            <CardContent className="pt-5 pb-4 space-y-1">
              <Icon className={`h-5 w-5 ${color}`}/>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="checkin" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-[460px]">
          <TabsTrigger value="checkin"><Scan className="mr-1 h-3 w-3"/>Check-in</TabsTrigger>
          <TabsTrigger value="announce"><Megaphone className="mr-1 h-3 w-3"/>Announce</TabsTrigger>
          <TabsTrigger value="analytics"><BarChart3 className="mr-1 h-3 w-3"/>Analytics</TabsTrigger>
        </TabsList>

        {/* ── Check-in Tab ── */}
        <TabsContent value="checkin" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* QR Scanner Simulator */}
            <Card className="bg-card/60 backdrop-blur-sm border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Scan className="h-5 w-5 text-primary"/>Scan / Lookup Participant</CardTitle>
                <CardDescription>Paste a QR value or type a participant name / email to check in.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Name, email, or paste QR string…"
                    value={scanInput}
                    onChange={e => setScanInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleScan()}
                  />
                  <Button onClick={handleScan} disabled={scanning} className="shrink-0">
                    {scanning ? "Scanning…" : <><Scan className="mr-1 h-4 w-4"/>Scan</>}
                  </Button>
                </div>

                <AnimatePresence>
                  {scanResult && (
                    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} className={`flex items-start gap-3 p-3 rounded-lg border ${scanResult.ok ? "border-green-500/30 bg-green-500/10 text-green-400" : "border-red-500/30 bg-red-500/10 text-red-400"}`}>
                      {scanResult.ok ? <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5"/> : <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5"/>}
                      <p className="text-sm font-medium">{scanResult.msg}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Sample QR for demo */}
                <div className="border border-dashed border-primary/20 rounded-xl p-4 flex flex-col items-center gap-2">
                  <p className="text-xs text-muted-foreground">Demo — scan or copy this QR value:</p>
                  <div className="bg-white p-3 rounded-xl">
                    <QRCodeSVG value="EVENTPLATFORM::PARTICIPANT::p2::John Doe::john@backend.io" size={120} level="M"/>
                  </div>
                  <p className="text-xs font-mono text-muted-foreground text-center break-all">
                    EVENTPLATFORM::PARTICIPANT::p2::John Doe::john@backend.io
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Check-in progress */}
            <Card className="bg-card/60 backdrop-blur-sm border-primary/10">
              <CardHeader>
                <CardTitle>Attendance Progress</CardTitle>
                <CardDescription>{checkedIn} of {registered} participants checked in</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full bg-secondary h-3 rounded-full overflow-hidden mb-4">
                  <motion.div className="bg-primary h-full rounded-full"
                    animate={{ width:`${Math.round((checkedIn/registered)*100)}%` }}
                    transition={{ type:"spring", stiffness:60, damping:20 }}
                  />
                </div>
                <p className="text-right text-sm font-bold mb-4">{Math.round((checkedIn/registered)*100)}%</p>
                {participants.map(p => (
                  <div key={p.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-7 w-7"><AvatarFallback className="text-xs">{p.name[0]}</AvatarFallback></Avatar>
                      <div>
                        <p className="text-sm font-medium leading-none">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.role}</p>
                      </div>
                    </div>
                    <Badge variant={p.checkIn === "Checked In" ? "default" : "outline"}
                      className={p.checkIn === "Checked In" ? "bg-green-500/20 text-green-400 border-green-500/30" : ""}>
                      {p.checkIn}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ── Announcements Tab ── */}
        <TabsContent value="announce" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Send className="h-5 w-5 text-primary"/>Broadcast Announcement</CardTitle>
                <CardDescription>Pushed instantly to all participant dashboards.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium">Title</label>
                  <Input placeholder="e.g. Schedule Change" value={annTitle} onChange={e=>setAnnTitle(e.target.value)}/>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Message</label>
                  <Input placeholder="Details of the announcement…" value={annBody} onChange={e=>setAnnBody(e.target.value)}/>
                </div>
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" checked={annUrgent} onChange={e=>setAnnUrgent(e.target.checked)} className="accent-red-500"/>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3 text-red-400"/> Mark as urgent
                  </span>
                </label>
                <Button className="w-full" onClick={handleAnnouncement} disabled={!annTitle||!annBody}>
                  <Send className="mr-2 h-4 w-4"/> Broadcast to All Participants
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary"/>Sent Announcements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-80 overflow-y-auto">
                <AnimatePresence>
                  {announcements.map(a => (
                    <motion.div key={a.id} initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} className={`border-l-2 pl-3 py-2 ${a.urgent ? "border-red-500" : "border-primary"}`}>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold">{a.title}</p>
                        <span className="text-xs text-muted-foreground">{a.timestamp}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{a.body}</p>
                      {a.urgent && <Badge className="mt-1 bg-red-500/20 text-red-400 border-red-500/30 text-xs">🚨 Urgent</Badge>}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ── Analytics Tab ── */}
        <TabsContent value="analytics" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-primary/10">
              <CardHeader><CardTitle>Track Distribution</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {Object.entries(submissions.reduce((acc, s) => ({ ...acc, [s.track]: (acc[s.track]||0)+1 }), {} as Record<string,number>)).map(([track, count]) => (
                  <div key={track}>
                    <div className="flex justify-between text-sm mb-1"><span>{track}</span><span className="font-bold">{count}</span></div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div className="h-full bg-primary rounded-full" animate={{ width:`${(count/submissions.length)*100}%` }} transition={{ type:"spring",stiffness:60 }}/>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-primary/10">
              <CardHeader><CardTitle>Live Leaderboard Preview</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader><TableRow><TableHead>Rank</TableHead><TableHead>Team</TableHead><TableHead className="text-right">Score</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {leaderboard.slice(0,5).map(row => (
                      <TableRow key={row.team}>
                        <TableCell>#{row.rank}</TableCell>
                        <TableCell className="font-medium">{row.team}</TableCell>
                        <TableCell className="text-right font-mono font-bold text-primary">{row.score.toFixed(1)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
