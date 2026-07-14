import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 1500;
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 500);
          }, 200);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-slate-100"
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-indigo/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-teal/10 rounded-full blur-[100px] animate-pulse delay-700" />

          <div className="relative flex flex-col items-center z-10 w-full max-w-xs px-4">
            <div className="mb-8 relative flex items-center justify-center">
              <svg
                width="80"
                height="80"
                viewBox="0 0 100 100"
                className="text-brand-indigo"
              >
                <motion.path
                  d="M 20 80 L 50 20 L 80 80 Z M 35 60 L 65 60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 1.2,
                    ease: "easeInOut",
                    repeat: 0
                  }}
                />
              </svg>
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-brand-teal/30 w-[100px] h-[100px] -m-[10px]"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold tracking-widest uppercase mb-2 font-outfit"
            >
              <span className="text-gradient-indigo-teal">ABHISHEK SINGH</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5 }}
              className="text-xs tracking-wider uppercase mb-8 text-slate-400 font-inter"
            >
              Python Full Stack Developer
            </motion.p>

            <div className="text-right w-full mb-2 font-mono text-sm text-brand-teal/80">
              {Math.round(progress)}%
            </div>

            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-indigo to-brand-teal rounded-full shadow-[0_0_10px_rgba(20,184,166,0.5)]"
                style={{ width: `${progress}%` }}
                layout
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export default LoadingScreen;
