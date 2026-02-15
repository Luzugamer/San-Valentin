import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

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
            initial={{ y: "110vh", opacity: 0, x: 0 }}
            animate={{ 
              y: "-10vh", 
              opacity: [0, 1, 1, 0],
              x: [0, Math.random() * 100 - 50, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: heart.duration, 
              delay: heart.delay,
              ease: "linear"
            }}
            style={{ left: heart.left, position: "absolute" }}
          >
            <Heart 
              size={heart.size} 
              fill="rgba(255, 182, 193, 0.4)" 
              className="text-pink-300/40" 
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const TypewriterText = ({ text, delay = 15, onComplete }: { text: string; delay?: number; onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, delay, text, onComplete]);

  return <span>{displayedText}</span>;
};

export default function Index() {
  // Fix for ReferenceError: VolumeX is not defined - ensuring fresh build
  const [showLetter, setShowLetter] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const [showSkip, setShowSkip] = useState(false);

  const startExperience = useCallback(() => {
    setStarted(true);
  }, []);

  const skipTyping = useCallback(() => {
    setIsFinished(true);
  }, []);

  useEffect(() => {
    if (started) {
      const timer = setTimeout(() => setShowLetter(true), 1000);
      const skipTimer = setTimeout(() => setShowSkip(true), 5000);
      return () => {
        clearTimeout(timer);
        clearTimeout(skipTimer);
      };
    }
  }, [started]);

  const letterContent = `Desde el primer instante en que nuestros caminos se cruzaron, supe que mi vida cambiaría para siempre. No era solo una corazonada, sino una certeza que latía con fuerza en mi pecho. Hoy, en este San Valentín, me detengo a contemplar la inmensidad de lo que hemos construido juntos, y mi corazón se llena de una gratitud infinita.

Tu amor ha sido el faro que me guía en los días de tormenta y el sol que ilumina mis momentos de mayor alegría. Cada risa compartida, cada mirada cómplice y cada silencio lleno de significado son tesoros que guardo en lo más profundo de mi ser. Me maravilla cómo logras convertir lo ordinario en extraordinario con solo tu presencia. Tu bondad, tu fuerza y esa luz única que emanas me inspiran a ser una mejor versión de mí mismo cada día.

Recuerdo con especial ternura aquel paseo bajo las estrellas, donde el mundo parecía detenerse solo para nosotros. O aquellas tardes de lluvia, refugiados en nuestro rincón favorito, sintiendo que no necesitábamos nada más que el calor del otro. Son esos instantes los que dan sentido a todo, los que me recuerdan que el verdadero hogar no es un lugar, sino una persona. Y esa persona eres tú.

Te prometo, hoy y siempre, que cuidaré de nuestro amor con la delicadeza que se merece. Prometo estar a tu lado en cada desafío, celebrar tus triunfos como si fueran míos y ser el hombro en el que puedas descansar cuando el mundo pese demasiado. Mi compromiso contigo es eterno, un lazo que se fortalece con cada amanecer que pasamos juntos.

Eres mi sueño hecho realidad, mi compañera de vida, mi gran amor. Gracias por elegirme, por amarme y por permitirme ser parte de tu historia. Que este día sea solo un recordatorio más de lo mucho que te amo y de todo lo hermoso que aún nos queda por vivir.`;

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-br from-red-50 via-pink-100 to-white flex items-center justify-center p-4 md:p-8">
      <FloatingHearts />
      
      <AnimatePresence>
        {!started && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-red-50/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mb-8"
            >
              <Heart size={80} className="text-red-500 fill-red-500 shadow-xl" />
            </motion.div>
            <h2 className="font-elegant text-5xl md:text-6xl text-red-700 mb-6 px-4">Un mensaje especial para ti</h2>
            <Button 
              onClick={startExperience}
              className="bg-red-600 hover:bg-red-700 text-white px-10 py-8 rounded-full text-2xl font-cursive shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              Abrir carta con amor
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={showLetter ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 w-full max-w-2xl flex flex-col items-center gap-8"
      >
        <div className="parchment p-8 md:p-12 rounded-lg border-double border-4 border-pink-200 shadow-2xl overflow-hidden min-h-[600px] flex flex-col w-full">
          {/* Decorative Corners */}
          <div className="absolute top-4 left-4 text-pink-300 opacity-50"><Heart size={24} /></div>
          <div className="absolute top-4 right-4 text-pink-300 opacity-50"><Heart size={24} /></div>
          <div className="absolute bottom-4 left-4 text-pink-300 opacity-50"><Heart size={24} /></div>
          <div className="absolute bottom-4 right-4 text-pink-300 opacity-50"><Heart size={24} /></div>

          <div className="relative z-20 flex-grow">
            <header className="text-center mb-10">
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="font-elegant text-5xl md:text-6xl text-red-700 mb-4"
              >
                Para mi amor en este San Valentín
              </motion.h1>
              <div className="h-px w-48 bg-pink-300 mx-auto opacity-50" />
            </header>

            <main className="font-cursive text-2xl md:text-3xl text-slate-800 leading-relaxed space-y-6">
              {showLetter && (
                <div className="whitespace-pre-wrap">
                  {isFinished ? (
                    <span>{letterContent}</span>
                  ) : (
                    <TypewriterText 
                      text={letterContent} 
                      delay={20} 
                      onComplete={() => setIsFinished(true)} 
                    />
                  )}
                </div>
              )}
              
              {!isFinished && showSkip && (
                <div className="flex justify-center mt-8">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={skipTyping}
                    className="text-pink-400 hover:text-pink-600 font-sans text-xs uppercase tracking-widest bg-pink-50/50"
                  >
                    Leer todo ahora
                  </Button>
                </div>
              )}
            </main>

            <footer className="mt-16 text-right">
              <AnimatePresence>
                {isFinished && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="font-cursive text-3xl md:text-4xl text-red-800"
                  >
                    <p className="italic mb-2">Con todo mi amor,</p>
                    <p className="font-elegant text-5xl md:text-6xl mt-2">Tu Leonardo</p>
                    <p className="text-sm text-slate-500 mt-6 font-sans uppercase tracking-widest">
                      14 de Febrero, 2025
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </footer>
          </div>
        </div>

        {/* New Button Below the Letter */}
        <AnimatePresence>
          {isFinished && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <Link to="/animation">
                <Button 
                  className="bg-red-500 hover:bg-red-600 text-white px-12 py-8 rounded-full text-3xl font-cursive shadow-xl hover:scale-110 transition-transform active:scale-95 group"
                >
                  <Heart className="mr-3 group-hover:fill-white" />
                  Toca aquí
                  <Heart className="ml-3 group-hover:fill-white" />
                </Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="fixed bottom-4 left-0 right-0 flex justify-center gap-6 opacity-30 pointer-events-none">
        <Heart size={20} className="text-red-400" />
        <Heart size={24} className="text-pink-400" />
        <Heart size={20} className="text-red-400" />
      </div>
    </div>
  );
}
