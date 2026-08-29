"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, ArrowRight, CheckCircle2, User, Mail, Briefcase, Layers } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useEventStore } from "@/store/eventStore";

const SKILL_OPTIONS = ["React","Next.js","Python","PyTorch","Node.js","Figma","CSS","Postgres","TensorFlow","Go","Rust","Web3","Solidity","DevOps","UI/UX"];
const ROLE_OPTIONS  = ["Frontend Dev","Backend Dev","Full Stack Eng","AI/ML Engineer","Product Designer","DevOps Engineer","Data Scientist","Web3 Dev"];

type Step = "form" | "confirm" | "done";

export default function RegisterPage() {
  const { registerParticipant } = useEventStore();

  const [step, setStep]       = useState<Step>("form");
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [role, setRole]       = useState("");
  const [skills, setSkills]   = useState<string[]>([]);
  const [participantId, setPid] = useState("");
  const [errors, setErrors]   = useState<Record<string,string>>({});

  const toggleSkill = (s: string) =>
    setSkills((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const validate = () => {
    const e: Record<string,string> = {};
    if (!name.trim())  e.name  = "Full name is required.";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = "Valid email required.";
    if (!role)         e.role  = "Please select your role.";
    if (skills.length === 0) e.skills = "Pick at least one skill.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setStep("confirm");
  };

  const handleConfirm = () => {
    const id = registerParticipant(name, email, role, skills);
    setPid(id);
    setStep("done");
  };

  const qrValue = `EVENTPLATFORM::PARTICIPANT::${participantId}::${name}::${email}`;

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-16 min-h-[80vh]">
      <div className="w-full max-w-xl space-y-6">

        {/* Step indicator */}
        <div className="flex items-center gap-2 justify-center mb-2">
          {(["form","confirm","done"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300 ${
                step === s ? "bg-primary text-primary-foreground border-primary" :
                (["form","confirm","done"].indexOf(step) > i) ? "bg-green-500 text-white border-green-500" :
                "border-muted-foreground text-muted-foreground"
              }`}>
                {["form","confirm","done"].indexOf(step) > i ? <CheckCircle2 className="h-4 w-4"/> : i+1}
              </div>
              {i < 2 && <div className={`h-px w-8 transition-all duration-500 ${["form","confirm","done"].indexOf(step) > i ? "bg-green-500" : "bg-muted"}`}/>}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* ── Step 1: Form ── */}
          {step === "form" && (
            <motion.div key="form" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{type:"spring",stiffness:120,damping:16}} className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-extrabold tracking-tight">Register for the Event</h1>
                <p className="text-muted-foreground mt-1">Fill in your details to get your unique QR ticket.</p>
              </div>

              {/* Name */}
              <div className="space-y-1">
                <label className="text-sm font-medium flex items-center gap-1"><User className="h-3 w-3"/> Full Name</label>
                <Input placeholder="Alex Developer" value={name} onChange={e=>setName(e.target.value)} className={errors.name?"border-red-500":""}/>
                {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-sm font-medium flex items-center gap-1"><Mail className="h-3 w-3"/> Email</label>
                <Input type="email" placeholder="alex@example.com" value={email} onChange={e=>setEmail(e.target.value)} className={errors.email?"border-red-500":""}/>
                {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
              </div>

              {/* Role */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-1"><Briefcase className="h-3 w-3"/> Your Role</label>
                <div className="flex flex-wrap gap-2">
                  {ROLE_OPTIONS.map(r=>(
                    <button key={r} onClick={()=>setRole(r)} className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${role===r?"bg-primary text-primary-foreground border-primary":"border-muted-foreground text-muted-foreground hover:border-primary hover:text-primary"}`}>
                      {r}
                    </button>
                  ))}
                </div>
                {errors.role && <p className="text-xs text-red-500">{errors.role}</p>}
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-1"><Layers className="h-3 w-3"/> Skills <span className="text-muted-foreground">(pick up to 5)</span></label>
                <div className="flex flex-wrap gap-2">
                  {SKILL_OPTIONS.map(s=>(
                    <button key={s} onClick={()=>skills.length<5||skills.includes(s)?toggleSkill(s):null}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${skills.includes(s)?"bg-primary/20 text-primary border-primary":"border-muted-foreground text-muted-foreground hover:border-primary hover:text-primary"}`}>
                      {s}
                    </button>
                  ))}
                </div>
                {errors.skills && <p className="text-xs text-red-500">{errors.skills}</p>}
              </div>

              <Button className="w-full" onClick={handleSubmit}>
                Continue <ArrowRight className="ml-2 h-4 w-4"/>
              </Button>
              <Link href="/" className="flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"><ArrowLeft className="h-3 w-3"/> Back to Home</Link>
            </motion.div>
          )}

          {/* ── Step 2: Confirm ── */}
          {step === "confirm" && (
            <motion.div key="confirm" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{type:"spring",stiffness:120,damping:16}} className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-extrabold tracking-tight">Confirm Your Details</h1>
                <p className="text-muted-foreground mt-1">Make sure everything looks right before we generate your QR ticket.</p>
              </div>
              <div className="rounded-xl border border-primary/20 bg-card/60 backdrop-blur-sm p-6 space-y-4">
                <div className="flex justify-between"><span className="text-muted-foreground text-sm">Name</span><span className="font-semibold">{name}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground text-sm">Email</span><span className="font-semibold">{email}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground text-sm">Role</span><span className="font-semibold">{role}</span></div>
                <div className="flex justify-between items-start gap-4"><span className="text-muted-foreground text-sm shrink-0">Skills</span><div className="flex flex-wrap gap-1 justify-end">{skills.map(s=><Badge key={s} variant="secondary">{s}</Badge>)}</div></div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={()=>setStep("form")}><ArrowLeft className="mr-2 h-4 w-4"/> Edit</Button>
                <Button className="flex-1" onClick={handleConfirm}>Confirm &amp; Register <ArrowRight className="ml-2 h-4 w-4"/></Button>
              </div>
            </motion.div>
          )}

          {/* ── Step 3: Done — QR Ticket ── */}
          {step === "done" && (
            <motion.div key="done" initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{type:"spring",stiffness:100,damping:16}} className="space-y-6 text-center">
              <motion.div initial={{scale:0}} animate={{scale:1}} transition={{delay:0.2,type:"spring",stiffness:200,damping:14}} className="mx-auto w-fit p-4 rounded-full bg-green-500/10 border border-green-500/30">
                <CheckCircle2 className="h-12 w-12 text-green-500"/>
              </motion.div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-green-400">You&apos;re Registered! 🎉</h1>
                <p className="text-muted-foreground mt-1">Show the QR code below at the venue entrance for fast check-in.</p>
              </div>

              {/* Client-side generated QR */}
              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="inline-block bg-white p-5 rounded-2xl shadow-xl shadow-primary/20 mx-auto">
                <QRCodeSVG value={qrValue} size={200} level="H" includeMargin={false}
                  imageSettings={{ src:"", height:0, width:0, excavate:false }}
                />
              </motion.div>

              <div className="rounded-xl border border-primary/20 bg-card/60 backdrop-blur-sm p-4 space-y-2 text-left">
                <p className="text-xs text-muted-foreground font-mono break-all">{qrValue}</p>
                <p className="text-sm"><span className="text-muted-foreground">Name:</span> <strong>{name}</strong></p>
                <p className="text-sm"><span className="text-muted-foreground">Role:</span> <strong>{role}</strong></p>
                <div className="flex flex-wrap gap-1 pt-1">{skills.map(s=><Badge key={s} variant="secondary">{s}</Badge>)}</div>
              </div>

              <Link href="/dashboard">
                <Button className="w-full">Go to Participant Dashboard <ArrowRight className="ml-2 h-4 w-4"/></Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
