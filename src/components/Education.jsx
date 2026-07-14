import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { education } from "../data/portfolioData";

export function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight font-outfit mb-3"
          >
            My <span className="text-gradient-indigo-teal">Education</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-brand-indigo rounded-full mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm font-medium font-inter uppercase tracking-widest text-slate-500"
          >
            Academic background and achievements
          </motion.p>
        </div>

        <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 space-y-12">
          {education.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              <div className="absolute left-[-37px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border-4 border-brand-indigo dark:border-brand-teal flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-110" />

              <div className="p-6 rounded-2xl glass-card relative overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-r from-brand-indigo/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="flex flex-col space-y-2 mb-4 font-outfit">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-indigo dark:group-hover:text-brand-teal transition-colors">
                      {item.degree}
                    </h3>
                    <span className="inline-flex px-2.5 py-0.5 rounded-lg text-[10px] font-bold tracking-wider bg-brand-indigo/10 text-brand-indigo dark:text-brand-teal dark:bg-brand-teal/10 uppercase">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                    <span>{item.school}</span>
                  </p>
                </div>

                <ul className="list-none space-y-2 text-sm text-slate-600 dark:text-slate-400 font-inter">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <Award className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Education;
