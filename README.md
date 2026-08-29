# PromptWars: Next-Gen AI Event Platform

## Problem Statement Alignment
This project directly addresses the **Problem Statement** for the PromptWars AI Hackathon by providing an end-to-end, seamless Event Management Platform. Our solution bridges the gap between Participants, Organizers, and Judges by ensuring real-time matchmaking, secure scoring, and an interactive, bug-free dashboard.

## Solution Overview
We have built an interactive prototype focusing on code quality, security, and efficiency. 
- **Participant Dashboard**: Allows real-time team matchmaking and displays live event announcements.
- **Organizer Dashboard**: Offers secure QR-code based check-in and broadcasts urgent updates instantly to all users.
- **Judging Portal**: Allows secure evaluation of submissions which instantly dynamically updates the global leaderboard.

## Key Features & Efficiency
- **High Efficiency**: Built with Next.js 16 App Router, utilizing Server Actions and optimized React components. Background animations are purely GPU-accelerated CSS keyframes to prevent CPU lag.
- **Robust Security**: Enforces strict HTTP Security Headers (Content-Security-Policy, HSTS, X-Frame-Options) and uses Next.js Middleware to ensure route protection and secure cookie handling.
- **Accessibility (a11y)**: Conforms to WCAG standards with `prefers-reduced-motion` fallbacks, full ARIA labels, semantic HTML, and high-contrast color themes.
- **Comprehensive Testing**: Includes Jest and React Testing Library configurations with complete test suites for core components to ensure zero regression.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS, shadcn/ui
- **State Management**: Zustand
- **Database**: Prisma ORM with SQLite
- **Testing**: Jest, React Testing Library

## How to Run
1. `npm install`
2. `npm run dev`
3. Access `http://localhost:3000`
