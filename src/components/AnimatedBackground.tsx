"use client";

/**
 * AnimatedBackground — GPU-accelerated, zero-lag version.
 * Uses CSS keyframes (transform/opacity only) instead of JS-driven
 * framer-motion values so the browser can offload entirely to the compositor.
 */
export default function AnimatedBackground() {
  return (
    <>
      <style>{`
        /* Orbs */
        @keyframes orb1 { 0%,100%{transform:translate(0,0) scale(1)}  33%{transform:translate(30px,-25px) scale(1.08)} 66%{transform:translate(-20px,20px) scale(0.96)} }
        @keyframes orb2 { 0%,100%{transform:translate(0,0) scale(1)}  33%{transform:translate(-35px,20px) scale(1.05)} 66%{transform:translate(25px,-30px) scale(0.97)} }
        @keyframes orb3 { 0%,100%{transform:translate(0,0) scale(1)}  33%{transform:translate(20px,35px) scale(0.94)} 66%{transform:translate(-30px,-15px) scale(1.06)} }
        @keyframes orb4 { 0%,100%{transform:translate(0,0) scale(1)}  50%{transform:translate(28px,-28px) scale(1.1)} }

        /* Scan beam */
        @keyframes scan { 0%{top:0%} 100%{top:100%} }

        /* Particles */
        @keyframes rise { 0%{transform:translateY(0);opacity:0} 20%{opacity:.7} 80%{opacity:.5} 100%{transform:translateY(-110px);opacity:0} }

        .bg-orb { position:absolute; border-radius:9999px; pointer-events:none; will-change:transform; }
        .scan-beam { position:absolute; left:0; right:0; height:1px; pointer-events:none; will-change:top; animation:scan 12s linear infinite; }
        .bg-particle { position:absolute; border-radius:9999px; pointer-events:none; will-change:transform,opacity; animation:rise linear infinite; }

        @media (prefers-reduced-motion: reduce) {
          .bg-orb, .scan-beam, .bg-particle {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {/* Deep base gradient */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#0d0520 0%,#0c0718 50%,#0d0520 100%)" }} />

        {/* Orb 1 – large violet, top-left */}
        <div className="bg-orb" style={{ width:520,height:520,left:"8%",top:"10%",background:"radial-gradient(circle,rgba(139,92,246,.18) 0%,transparent 70%)",filter:"blur(30px)",animation:"orb1 20s ease-in-out infinite" }} />
        {/* Orb 2 – medium purple, top-right */}
        <div className="bg-orb" style={{ width:380,height:380,left:"68%",top:"5%",background:"radial-gradient(circle,rgba(168,85,247,.14) 0%,transparent 70%)",filter:"blur(28px)",animation:"orb2 24s ease-in-out infinite 4s" }} />
        {/* Orb 3 – large indigo, bottom-right */}
        <div className="bg-orb" style={{ width:460,height:460,left:"72%",top:"55%",background:"radial-gradient(circle,rgba(109,40,217,.15) 0%,transparent 70%)",filter:"blur(32px)",animation:"orb3 18s ease-in-out infinite 2s" }} />
        {/* Orb 4 – small fuchsia, bottom-left */}
        <div className="bg-orb" style={{ width:300,height:300,left:"15%",top:"65%",background:"radial-gradient(circle,rgba(192,132,252,.12) 0%,transparent 70%)",filter:"blur(24px)",animation:"orb4 22s ease-in-out infinite 7s" }} />

        {/* Subtle grid */}
        <svg className="absolute inset-0 w-full h-full" style={{ opacity:.03 }} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0L0 0 0 48" fill="none" stroke="rgba(139,92,246,1)" strokeWidth="0.7"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>

        {/* Scan beam */}
        <div
          className="scan-beam"
          style={{ background:"linear-gradient(90deg,transparent 0%,rgba(139,92,246,.35) 40%,rgba(192,132,252,.55) 50%,rgba(139,92,246,.35) 60%,transparent 100%)", boxShadow:"0 0 10px 1px rgba(139,92,246,.25)" }}
        />

        {/* Floating particles – staggered delays, varying sizes */}
        {([
          [14,"12%","82%",6,0],  [7,"27%","55%",8,1.5],[10,"41%","78%",7,3],
          [12,"58%","65%",9,0.5],[8, "73%","88%",6,2], [6, "88%","40%",10,4],
          [9, "5%", "35%",7,2.5],[11,"35%","20%",8,1], [7, "62%","30%",9,3.5],
          [8, "80%","18%",7,0.8],[10,"22%","90%",6,1.2],[6,"50%","50%",8,2.8],
        ] as [number,string,string,number,number][]).map(([size,x,y,dur,delay],i) => (
          <div
            key={i}
            className="bg-particle"
            style={{
              width:size,height:size,
              left:x,top:y,
              background:"rgba(192,132,252,0.65)",
              boxShadow:"0 0 5px 1px rgba(139,92,246,.4)",
              animationDuration:`${dur}s`,
              animationDelay:`${delay}s`,
            }}
          />
        ))}

        {/* Vignette */}
        <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse at center,transparent 45%,rgba(8,3,18,.75) 100%)" }} />
      </div>
    </>
  );
}
