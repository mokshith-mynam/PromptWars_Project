"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { QrCode, Users, Bell, Search, CheckCircle2 } from "lucide-react";
import dynamic from "next/dynamic";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useEventStore } from "@/store/eventStore";

const LazyQRCodeSVG = dynamic(() => import("qrcode.react").then(mod => mod.QRCodeSVG), { ssr: false, loading: () => <div className="h-[200px] w-[200px] animate-pulse bg-muted rounded-md" /> });

export default function ParticipantDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  
  const { invited, toggleInvite, announcements, participants } = useEventStore();

  const filteredParticipants = participants.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      className="p-4 md:p-8 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Alex!</h1>
          <p className="text-muted-foreground">Participant &bull; PromptWars Hackathon 2026</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="default" className="shadow-lg shadow-primary/20 shrink-0">
              <QrCode className="mr-2 h-4 w-4" />
              View Check-in QR
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md flex flex-col items-center justify-center p-8">
            <DialogHeader className="text-center w-full">
              <DialogTitle className="text-center text-2xl">Your Event Ticket</DialogTitle>
              <DialogDescription className="text-center">Show this QR code at the registration desk.</DialogDescription>
            </DialogHeader>
            <div className="bg-white p-4 rounded-xl mt-4">
              <LazyQRCodeSVG 
                value="EVENTPLATFORM::PARTICIPANT::alex-001::Alex Developer::alex@example.com" 
                size={200} 
                level="H"
              />
            </div>
            <p className="font-mono text-muted-foreground mt-4 tracking-widest">ID: alex-001</p>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-[400px]">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="team">My Team</TabsTrigger>
          <TabsTrigger value="announcements">Updates</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Current Event</CardTitle>
                <CardDescription>PromptWars AI Hackathon</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center"><Bell className="mr-1 h-4 w-4" /> Starts in 2 days</div>
                  <div className="flex items-center"><Users className="mr-1 h-4 w-4" /> 245 Registered</div>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <h4 className="font-semibold text-primary mb-2">Next Step: Find a Team</h4>
                  <p className="text-sm">You haven't joined a team yet. Head over to the team matching portal to find members with the skills you need.</p>
                  <Button className="mt-4" size="sm" onClick={() => setActiveTab("team")}>Find Teammates</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>My Profile</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center text-center space-y-4">
                <Avatar className="h-24 w-24 border-4 border-primary/20">
                  <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Alex" />
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg">Alex Developer</h3>
                  <p className="text-sm text-muted-foreground">Full Stack Engineer</p>
                </div>
                <div className="flex gap-2 flex-wrap justify-center">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Next.js</Badge>
                  <Badge variant="secondary">UI/UX</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="team" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Matchmaking</CardTitle>
              <CardDescription>Find participants looking for a team.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="search" 
                  aria-label="Search participants"
                  placeholder="Search by skills, name, or role..." 
                  className="pl-8" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="space-y-4">
                {filteredParticipants.length > 0 ? filteredParticipants.map((p) => {
                  const isInvited = invited.includes(p.id);
                  return (
                    <div key={p.id} className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={`https://i.pravatar.cc/150?img=${p.img}`} alt={`${p.name}'s profile picture`} />
                          <AvatarFallback>{p.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{p.name}</p>
                          <p className="text-sm text-muted-foreground">{p.role}</p>
                        </div>
                      </div>
                      <div className="hidden md:flex gap-2">
                        {p.skills.map(s => <Badge key={s} variant="outline">{s}</Badge>)}
                      </div>
                      <Button 
                        variant={isInvited ? "outline" : "secondary"} 
                        size="sm" 
                        onClick={() => toggleInvite(p.id)}
                        disabled={isInvited}
                        className="w-[90px]"
                      >
                        {isInvited ? (
                          <><CheckCircle2 className="h-3 w-3 mr-1 text-green-500" /> Invited</>
                        ) : "Invite"}
                      </Button>
                    </div>
                  );
                }) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No participants found matching "{searchQuery}"
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Updates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {announcements.length > 0 ? announcements.map((announcement) => (
                <div key={announcement.id} className={`border-l-2 ${announcement.urgent ? 'border-red-500' : 'border-primary'} pl-4 py-2`}>
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{announcement.title}</h4>
                    <span className="text-xs text-muted-foreground">
                      {new Date(announcement.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-sm mt-1">{announcement.body}</p>
                </div>
              )) : (
                <div className="text-center py-8 text-muted-foreground">
                  No announcements yet.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
