import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function GlowBackground() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate constant elegant floating stardust particles
    const items = Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 12 + 8,
    }));
    setParticles(items);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#020203]">
      {/* Deep dark space-like overlay */}
      <div className="absolute inset-0 bg-cover bg-center mix-blend-color-dodge opacity-20" />

      {/* Cyber ambient skyline backdrop representation */}
      <div className="absolute bottom-0 inset-x-0 h-[60vh] bg-gradient-to-t from-[#09080d] via-[#040406] to-transparent" />

      {/* Dynamic Golden glow backdrops - Top Light */}
      <motion.div
        animate={{
          scale: [1, 1.1, 0.95, 1],
          opacity: [0.3, 0.45, 0.35, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[600px] h-[500px] rounded-full bg-radial-glow opacity-30 filter blur-[120px]"
      />

      {/* Blue cyber portal glow - Left/Right accent */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-radial-blue-glow opacity-20 filter blur-[140px]"
      />
      
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-orange-500/10 filter blur-[150px]"
      />

      {/* Skyline silhouettes (cyber premium feeling) */}
      <div className="absolute bottom-0 inset-x-0 h-[300px] opacity-[0.06] flex items-end justify-between px-10 pointer-events-none">
        <div className="w-[8%] h-[220px] bg-gradient-to-t from-orange-500 to-transparent clip-path-building" />
        <div className="w-[12%] h-[280px] bg-gradient-to-t from-sky-500 to-transparent clip-path-building" />
        <div className="w-[5%] h-[150px] bg-gradient-to-t from-orange-400 to-transparent clip-path-building" />
        <div className="w-[10%] h-[320px] bg-gradient-to-t from-sky-400 to-transparent clip-path-building" />
        <div className="w-[8%] h-[190px] bg-gradient-to-t from-orange-400 to-transparent clip-path-building" />
        <div className="w-[14%] h-[260px] bg-gradient-to-t from-orange-500 to-transparent clip-path-building" />
        <div className="w-[5%] h-[120px] bg-gradient-to-t from-purple-500 to-transparent clip-path-building" />
      </div>

      {/* Floating starsparticles */}
      <div className="absolute inset-0 z-0">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.1, y: `${p.y}%`, x: `${p.x}%` }}
            animate={{
              y: [ `${p.y}%`, `${(p.y - 12 + 100) % 100}%` ],
              opacity: [0.1, 0.7, 0.4, 0.1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute rounded-full bg-orange-400/80"
            style={{
              width: p.size,
              height: p.size,
              boxShadow: "0 0 6px rgba(249, 115, 22, 0.6)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
