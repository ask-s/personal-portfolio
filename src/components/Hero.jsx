import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export function Hero() {
  const [typedText, setTypedText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const titles = personalInfo.titles;

  useEffect(() => {
    const activeWord = titles[titleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(activeWord.substring(0, typedText.length - 1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedText(activeWord.substring(0, typedText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    if (!isDeleting && typedText === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      setTypingSpeed(150);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, titleIndex, titles, typingSpeed]);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-indigo/10 dark:bg-brand-indigo/5 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 40, -30, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-teal/10 dark:bg-brand-teal/5 rounded-full blur-[140px]"
        />
      </div>

      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute top-[20%] left-[15%] w-2 h-2 rounded-full bg-brand-indigo animate-bounce delay-100" />
        <div className="absolute top-[60%] left-[80%] w-3 h-3 rounded-full bg-brand-teal animate-pulse delay-500" />
        <div className="absolute bottom-[30%] left-[25%] w-1.5 h-1.5 rounded-full bg-brand-violet animate-bounce delay-1000" />
        <div className="absolute top-[10%] left-[70%] w-2.5 h-2.5 rounded-full bg-brand-cyan animate-ping delay-300" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex self-center lg:self-start px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-brand-indigo dark:text-brand-teal bg-brand-indigo/10 dark:bg-brand-teal/10 uppercase select-none">
            Welcome to my space
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-outfit"
          >
            Hi, I'm <span className="text-gradient-indigo-teal">{personalInfo.name}</span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-200 h-10 font-outfit"
          >
            I am a{" "}
            <span className="text-brand-indigo dark:text-brand-teal border-r-2 border-brand-indigo dark:border-brand-teal pr-1 animate-pulse">
              {typedText}
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-inter"
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <div className="flex gap-4">
              <button
                onClick={() => handleScrollTo("projects")}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet hover:from-brand-indigo/90 hover:to-brand-violet/90 text-white font-medium text-sm shadow-md shadow-brand-indigo/20 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                View My Work
              </button>
              <button
                onClick={() => handleScrollTo("contact")}
                className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 text-slate-700 dark:text-slate-300 font-medium text-sm transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer glass-card"
              >
                Contact Me
              </button>
            </div>

            <div className="flex space-x-3 sm:ml-4 pt-4 sm:pt-0 border-t sm:border-t-0 sm:border-l border-slate-300 dark:border-slate-800 sm:pl-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-brand-indigo dark:hover:text-brand-teal hover:border-brand-indigo dark:hover:border-brand-teal transition-all duration-300 transform hover:scale-105"
                aria-label="GitHub Account"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-brand-indigo dark:hover:text-brand-teal hover:border-brand-indigo dark:hover:border-brand-teal transition-all duration-300 transform hover:scale-105"
                aria-label="LinkedIn Account"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-brand-indigo dark:hover:text-brand-teal hover:border-brand-indigo dark:hover:border-brand-teal transition-all duration-300 transform hover:scale-105"
                aria-label="Twitter/X Account"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-indigo/35 via-brand-violet/20 to-brand-teal/35 blur-md"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 rounded-full border border-dashed border-brand-teal/40"
            />
            <motion.div
              whileHover={{ scale: 1.03, rotate: 1 }}
              className="absolute inset-4 rounded-full overflow-hidden bg-slate-100 border-4 border-white dark:border-slate-900 shadow-2xl relative"
            >
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-indigo/10 mix-blend-overlay hover:bg-transparent transition-colors duration-300" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.5 }}
        onClick={() => handleScrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer z-10 text-slate-400 hover:text-brand-indigo dark:hover:text-brand-teal transition-colors flex flex-col items-center gap-1.5"
      >
        <span className="text-[10px] uppercase tracking-widest font-mono select-none">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="p-1 rounded-full border border-slate-400 dark:border-slate-700 flex items-center justify-center h-8 w-5"
        >
          <div className="w-1.5 h-2 bg-slate-400 dark:bg-slate-700 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
export default Hero;
