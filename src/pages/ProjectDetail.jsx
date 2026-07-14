import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Github, ExternalLink, Check, Tag, ShieldCheck } from "lucide-react";
import { projects } from "../data/portfolioData";

export function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 pb-12 bg-slate-50 dark:bg-slate-950 font-inter">
        <Helmet>
          <title>Project Not Found | Portfolio</title>
        </Helmet>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4 max-w-sm px-6"
        >
          <h2 className="text-2xl font-bold font-outfit text-slate-900 dark:text-white">Project Not Found</h2>
          <p className="text-slate-500 dark:text-slate-400">
            The project you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-brand-indigo text-white font-semibold text-sm shadow-md hover:bg-brand-indigo/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back Home</span>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="min-h-screen pt-24 pb-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-inter"
    >
      <Helmet>
        <title>{`${project.title} | Abhishek Singh Project Showcase`}</title>
        <meta name="description" content={project.description} />
        <meta name="keywords" content={`${project.title}, ${project.tags.join(", ")}, Web Engineering, Portfolio`} />
        <meta property="og:title" content={`${project.title} | Abhishek Singh`} />
        <meta property="og:description" content={project.description} />
        <meta property="og:image" content={project.image} />
      </Helmet>

      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-brand-indigo dark:hover:text-brand-teal transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        <div className="space-y-4 mb-10 font-outfit">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold tracking-wider bg-brand-teal/10 text-brand-teal uppercase border border-brand-teal/20">
            {project.category}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            {project.title}
          </h1>
        </div>

        <div className="relative aspect-video rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl mb-12 bg-slate-900">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-outfit text-slate-900 dark:text-white">Project Overview</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-outfit text-slate-900 dark:text-white">Key Features</h3>
              <div className="grid grid-cols-1 gap-4">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/40"
                  >
                    <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-500 shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6 w-full">
            <div className="p-6 rounded-2xl glass-card space-y-6">
              <h3 className="text-lg font-bold font-outfit text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
                Project Spec
              </h3>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Technologies</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Quality Assurance</span>
                </span>
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Verified Integration</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet hover:from-brand-indigo/90 hover:to-brand-violet/90 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Demo</span>
                </a>
                
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 text-slate-700 dark:text-slate-300 font-semibold text-sm transition-colors duration-300 flex items-center justify-center space-x-2 cursor-pointer glass-card"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
export default ProjectDetail;
