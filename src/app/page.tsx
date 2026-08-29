"use client";

import Link from "next/link";
import { ArrowRight, Trophy, Users, Calendar, QrCode } from "lucide-react";
import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 120, damping: 12 } },
  hover: { scale: 1.05, translateY: -10, transition: { type: "spring", stiffness: 300 } }
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-full flex-1 px-4 text-center mt-20">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-4xl space-y-8"
      >
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight">
          The Ultimate <motion.span 
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary bg-[length:200%_auto]"
          >Event Management</motion.span> Platform
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
          Streamline hackathons, conferences, and tech fests. Real-time dashboards for participants, organizers, and judges—all in one place.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 pt-8">
          <Link href="/dashboard" className="group inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
            Go to Dashboard <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
          </Link>
          <Link href="/register" className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
            Register for Event
          </Link>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-32 max-w-6xl w-full text-left pb-24"
      >
        {[
          { icon: QrCode, title: "Fast Check-in", desc: "Dynamic QR codes for instant on-site verification." },
          { icon: Users, title: "Team Formation", desc: "Smart matchmaking portal to find the perfect teammates." },
          { icon: Trophy, title: "Live Leaderboard", desc: "Real-time rankings and judging analytics." },
          { icon: Calendar, title: "Announcements", desc: "Push notifications for schedule changes and venue alerts." }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            variants={cardVariants}
            whileHover="hover"
            className="glass-card flex flex-col p-6 space-y-4 rounded-xl border cursor-pointer"
          >
            <div className="p-3 bg-primary/10 rounded-full w-fit">
              <feature.icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold">{feature.title}</h3>
            <p className="text-muted-foreground">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
