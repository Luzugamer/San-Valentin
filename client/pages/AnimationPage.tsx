import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev.slice(-20),
        {
          id: Date.now(),
          left: `${Math.random() * 100}%`,
          size: Math.random() * (30 - 10) + 10,
          duration: Math.random() * (15 - 5) + 5,
          delay: Math.random() * 5,
        },
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "110vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: heart.duration, delay: heart.delay, ease: "linear" }}
            style={{ left: heart.left, position: "absolute" }}
          >
            <Heart size={heart.size} fill="rgba(255, 182, 193, 0.4)" className="text-pink-300/40" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default function AnimationPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-red-50 via-pink-100 to-white flex flex-col items-center justify-center p-4"
    >
      <FloatingHearts />

      <div className="relative z-10 w-full max-w-3xl aspect-video bg-white/40 backdrop-blur-sm rounded-3xl border-4 border-pink-200 shadow-2xl flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 800 400" className="w-full h-full">
          {/* Ground */}
          <line x1="100" y1="350" x2="700" y2="350" stroke="#f472b6" strokeWidth="2" strokeDasharray="5,5" />

          {/* Man (Stick Figure) */}
          <g transform="translate(250, 0)">
            {/* Head */}
            <circle cx="0" cy="250" r="15" fill="none" stroke="#334155" strokeWidth="3" />
            {/* Body */}
            <line x1="0" y1="265" x2="0" y2="310" stroke="#334155" strokeWidth="3" />
            {/* Legs */}
            <line x1="0" y1="310" x2="-10" y2="350" stroke="#334155" strokeWidth="3" />
            <line x1="0" y1="310" x2="10" y2="350" stroke="#334155" strokeWidth="3" />
            {/* Static Left Arm */}
            <line x1="0" y1="275" x2="-15" y2="300" stroke="#334155" strokeWidth="3" />
            
            {/* Right Arm (Extending) */}
            <motion.line 
              x1="0" y1="275" 
              initial={{ x2: 10, y2: 300 }}
              animate={{ x2: 30, y2: 275 }}
              transition={{ delay: 3.5, duration: 0.8 }}
              stroke="#334155" strokeWidth="3" 
            />

            {/* Rose */}
            <motion.g
              initial={{ x: 10, y: 300, opacity: 1 }}
              animate={{ x: 30, y: 275 }}
              transition={{ delay: 3.5, duration: 0.8 }}
            >
              <line x1="0" y1="0" x2="0" y2="-15" stroke="#15803d" strokeWidth="2" />
              <circle cx="0" cy="-20" r="6" fill="#ef4444" />
              <path d="M-4 -20 Q0 -30 4 -20 Q0 -10 -4 -20" fill="#ef4444" />
            </motion.g>

            {/* Speech Bubble */}
            <motion.g
              initial={{ opacity: 0, scale: 0, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: -20 }}
              transition={{ delay: 4.5, duration: 0.5, type: "spring" }}
            >
              <path d="M 20 220 Q 20 180 60 180 L 140 180 Q 180 180 180 220 L 180 240 Q 180 280 140 280 L 60 280 Q 20 280 20 240 Z" fill="white" stroke="#f472b6" strokeWidth="2" />
              <path d="M 20 240 L 0 250 L 30 250" fill="white" stroke="#f472b6" strokeWidth="2" />
              <text x="100" y="240" textAnchor="middle" className="font-cursive text-2xl fill-red-600 font-bold">Te amo</text>
              
              {/* Little hearts around bubble */}
              <motion.g animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1 }}>
                <path d="M 160 190 Q 160 185 165 185 Q 170 185 170 190 Q 170 195 160 200 Q 150 195 150 190 Q 150 185 155 185 Q 160 185 160 190" fill="#f87171" />
              </motion.g>
              <motion.g animate={{ y: [0, -7, 0] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}>
                <path d="M 40 170 Q 40 167 43 167 Q 46 167 46 170 Q 46 173 40 176 Q 34 173 34 170 Q 34 167 37 167 Q 40 167 40 170" fill="#f472b6" />
              </motion.g>
            </motion.g>
          </g>

          {/* Woman (Stick Figure) */}
          <motion.g
            initial={{ x: 650 }}
            animate={{ x: 380 }}
            transition={{ duration: 3, ease: "linear" }}
          >
            {/* Head */}
            <circle cx="0" cy="250" r="15" fill="none" stroke="#334155" strokeWidth="3" />
            {/* Body (A-line dress/triangular body) */}
            <path d="M 0 265 L -15 310 L 15 310 Z" fill="none" stroke="#334155" strokeWidth="3" />
            {/* Legs (Walking animation) */}
            <motion.line 
              x1="-5" y1="310" 
              animate={{ x2: [-15, 5, -15], y2: [350, 350, 350] }}
              transition={{ repeat: 6, duration: 0.5 }}
              stroke="#334155" strokeWidth="3" 
            />
            <motion.line 
              x1="5" y1="310" 
              animate={{ x2: [5, -15, 5], y2: [350, 350, 350] }}
              transition={{ repeat: 6, duration: 0.5 }}
              stroke="#334155" strokeWidth="3" 
            />
            {/* Arms */}
            <motion.line 
              x1="-5" y1="275" 
              animate={{ x2: [-15, 0, -15], y2: [290, 290, 290] }}
              transition={{ repeat: 6, duration: 0.5 }}
              stroke="#334155" strokeWidth="3" 
            />
            <motion.line 
              x1="5" y1="275" 
              animate={{ x2: [15, 0, 15], y2: [290, 290, 290] }}
              transition={{ repeat: 6, duration: 0.5 }}
              stroke="#334155" strokeWidth="3" 
            />
          </motion.g>
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 6 }}
        className="mt-12 flex flex-col items-center gap-4"
      >
        <p className="font-cursive text-3xl text-red-700 text-center px-4">
          Cada paso me acerca más a ti...
        </p>
        <Link to="/">
          <Button variant="ghost" className="text-pink-500 hover:text-red-600 font-cursive text-xl">
            Volver a la carta
          </Button>
        </Link>
      </motion.div>
    </motion.div>
  );
}
