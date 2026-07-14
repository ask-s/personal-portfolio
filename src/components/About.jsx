import { motion } from "framer-motion";
import { GraduationCap, Code, BookOpen } from "lucide-react";
import { personalInfo, projects } from "../data/portfolioData";

export function About() {
  const projectsCount = projects.length;

  const stats = [
    {
      icon: BookOpen,
      value: "BCA",
      label: "Course of Study",
      color: "text-brand-indigo bg-brand-indigo/10",
    },
    {
      icon: Code,
      value: `${projectsCount}`,
      label: "Personal Projects",
      color: "text-brand-teal bg-brand-teal/10",
    },
    {
      icon: GraduationCap,
      value: "2026",
      label: "Graduation Year",
      color: "text-brand-violet bg-brand-violet/10",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight font-outfit mb-3"
          >
            About <span className="text-gradient-indigo-teal">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-brand-indigo rounded-full mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm font-medium font-inter uppercase tracking-widest text-slate-500"
          >
            My story and educational coordinates
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 w-full">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{
                    scale: 1.02,
                    y: -4,
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)"
                  }}
                  className="p-6 rounded-2xl glass-card flex items-center space-x-6 relative group overflow-hidden cursor-default"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-brand-indigo/5 to-brand-teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className={`p-4 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div>
                    <h4 className="text-3xl font-extrabold font-outfit text-slate-900 dark:text-white">
                      {stat.value}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wide mt-1 font-inter">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold tracking-tight font-outfit text-slate-900 dark:text-white">
              Bridging Backend Architecture & Responsive Interfaces
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-inter">
              {personalInfo.subBio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm font-inter">
              <div className="flex items-center space-x-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-indigo shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                <span className="text-slate-500 dark:text-slate-400 font-medium mr-2">Location:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{personalInfo.location}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-teal shadow-[0_0_8px_rgba(20,184,166,0.6)]" />
                <span className="text-slate-500 dark:text-slate-400 font-medium mr-2">Email:</span>
                <a href={`mailto:${personalInfo.email}`} className="font-semibold text-brand-indigo dark:text-brand-teal hover:underline">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-violet shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
                <span className="text-slate-500 dark:text-slate-400 font-medium mr-2">Education:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">BCA Undergrad</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                <span className="text-slate-500 dark:text-slate-400 font-medium mr-2">Interests:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Full-Stack & AI</span>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap gap-4">
              <a
                href={personalInfo.resumeUrl}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-medium text-sm border border-slate-800 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-md cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" />
                <span>View CV / Resume</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
export default About;
