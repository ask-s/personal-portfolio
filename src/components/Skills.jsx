import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { skillCategories } from "../data/portfolioData";

const getSkillIcon = (iconName) => {
  switch (iconName) {
    case "PythonIcon":
      return Icons.Flame;
    case "TypeScriptIcon":
      return Icons.SquareTerminal;
    case "ReactIcon":
      return Icons.Atom;
    case "TailwindIcon":
      return Icons.Palette;
    case "HTMLIcon":
      return Icons.Globe;
    case "NodeIcon":
      return Icons.Server;
    case "GraphQLIcon":
      return Icons.Network;
    case "DbIcon":
      return Icons.Database;
    case "GitIcon":
      return Icons.GitBranch;
    case "DeployIcon":
      return Icons.Github;
    default:
      return Icons.Code;
  }
};

function SkillBar({ skill, index }) {
  const Icon = getSkillIcon(skill.iconName);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-2.5 text-slate-800 dark:text-slate-200">
          <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-brand-indigo dark:text-brand-teal">
            <Icon className="w-4 h-4" />
          </div>
          <span className="font-semibold font-outfit">{skill.name}</span>
        </div>
        <span className="font-mono font-medium text-slate-500 dark:text-slate-400">{skill.level}%</span>
      </div>
      
      <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-brand-indigo to-brand-teal rounded-full shadow-[0_0_10px_rgba(99,102,241,0.2)]"
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight font-outfit mb-3"
          >
            Technical <span className="text-gradient-indigo-teal">Skills</span>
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
            My specialized technology stack & competencies
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              className="p-8 rounded-2xl glass-card flex flex-col space-y-6 relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-b from-brand-indigo/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <h3 className="text-lg font-bold font-outfit text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center justify-between">
                <span>{category.category}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-indigo group-hover:bg-brand-teal transition-colors" />
              </h3>

              <div className="flex flex-col space-y-5">
                {category.skills.map((skill, index) => (
                  <SkillBar key={index} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Skills;
