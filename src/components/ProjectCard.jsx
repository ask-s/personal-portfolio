import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="group rounded-2xl glass-card overflow-hidden flex flex-col h-full relative cursor-default transition-all duration-300 hover:shadow-xl hover:shadow-brand-indigo/5 border border-slate-200/60 dark:border-slate-800/40"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors duration-300" />
        
        <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest bg-slate-900/90 text-brand-teal uppercase backdrop-blur-sm select-none border border-slate-800/30">
          {project.category}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-grow space-y-4">
        <div className="space-y-2">
          <Link
            to={`/project/${project.id}`}
            className="inline-block group-hover:text-brand-indigo dark:group-hover:text-brand-teal transition-colors cursor-pointer"
          >
            <h3 className="text-xl font-bold font-outfit text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>{project.title}</span>
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </h3>
          </Link>
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed font-inter">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tags.slice(0, 4).map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold font-inter bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/35 dark:border-slate-800/35"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-semibold font-inter bg-brand-indigo/10 text-brand-indigo dark:text-brand-teal dark:bg-brand-teal/10">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        <div className="flex-grow" />

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/60 text-sm font-inter">
          <Link
            to={`/project/${project.id}`}
            className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 hover:text-brand-indigo dark:hover:text-brand-teal transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <span>Learn More</span>
          </Link>

          <div className="flex items-center space-x-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-brand-indigo dark:hover:text-brand-teal hover:border-brand-indigo dark:hover:border-brand-teal transition-all duration-300 cursor-pointer"
              aria-label="View Source Code on GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-brand-indigo dark:hover:text-brand-teal hover:border-brand-indigo dark:hover:border-brand-teal transition-all duration-300 cursor-pointer"
              aria-label="Open Live Demo Website"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
export default ProjectCard;
