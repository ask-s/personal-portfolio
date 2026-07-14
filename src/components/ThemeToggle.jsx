import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 glass-card relative cursor-pointer group"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      <div className="relative w-5 h-5 overflow-hidden flex items-center justify-center">
        {theme === "light" ? (
          <motion.div
            key="sun"
            initial={{ y: 20, opacity: 0, rotate: -45 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -20, opacity: 0, rotate: 45 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="text-amber-500"
          >
            <Sun className="w-5 h-5 fill-amber-500/20" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ y: 20, opacity: 0, rotate: 45 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -20, opacity: 0, rotate: -45 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="text-indigo-400"
          >
            <Moon className="w-5 h-5 fill-indigo-400/20" />
          </motion.div>
        )}
      </div>
      <span className="absolute inset-0 rounded-xl bg-brand-indigo/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </button>
  );
}
export default ThemeToggle;
