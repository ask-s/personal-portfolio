import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Mail, MapPin, Loader2, AlertCircle } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [focusedFields, setFocusedFields] = useState({});
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleFocus = (field) => {
    setFocusedFields(prev => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field, val) => {
    if (!val) {
      setFocusedFields(prev => ({ ...prev, [field]: false }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setStatus("error");
      setErrorMsg("Please provide a valid email address.");
      return;
    }

    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setFocusedFields({});
      
      setTimeout(() => setStatus("idle"), 4000);
    }, 1500);
  };

  return (
    <section
      id="contact"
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
            Get In <span className="text-gradient-indigo-teal">Touch</span>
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
            Let's build something beautiful together
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl glass-card relative overflow-hidden w-full h-full"
          >
            <span className="absolute inset-0 bg-gradient-to-tr from-brand-indigo/5 to-transparent pointer-events-none" />

            <div className="space-y-6 relative z-10 font-inter">
              <h3 className="text-2xl font-bold tracking-tight font-outfit text-slate-900 dark:text-white mb-2">
                Contact Information
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-sm">
                Have an exciting internship opportunity, project idea, or just want to say hi? Feel free to drop a message!
              </p>

              <div className="space-y-6 pt-6 text-sm">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-brand-indigo/10 text-brand-indigo dark:text-brand-teal flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white font-outfit">Email Me</h4>
                    <a href={`mailto:${personalInfo.email}`} className="text-slate-500 hover:text-brand-indigo transition-colors mt-0.5 block">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white font-outfit">Location</h4>
                    <span className="text-slate-500 mt-0.5 block">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-200/50 dark:border-slate-800/30 text-xs text-slate-400 font-mono">
              Status: Seeking developer internships
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 p-8 rounded-3xl bg-white dark:bg-slate-900 transition-colors duration-300 w-full shadow-lg border border-slate-200/50 dark:border-slate-800/20"
          >
            <form onSubmit={handleSubmit} className="space-y-6 font-inter">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus("name")}
                    onBlur={(e) => handleBlur("name", e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none focus:border-brand-indigo dark:focus:border-brand-teal focus:ring-1 focus:ring-brand-indigo/35 transition-all duration-300"
                  />
                  <label
                    htmlFor="name"
                    className={`absolute left-4 top-3.5 text-slate-400 pointer-events-none transition-all duration-300 text-sm origin-left ${
                      focusedFields["name"] || form.name
                        ? "-translate-y-6 scale-90 text-brand-indigo dark:text-brand-teal bg-white dark:bg-slate-999 px-1.5"
                        : ""
                    }`}
                  >
                    Your Name *
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus("email")}
                    onBlur={(e) => handleBlur("email", e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none focus:border-brand-indigo dark:focus:border-brand-teal focus:ring-1 focus:ring-brand-indigo/35 transition-all duration-300"
                  />
                  <label
                    htmlFor="email"
                    className={`absolute left-4 top-3.5 text-slate-400 pointer-events-none transition-all duration-300 text-sm origin-left ${
                      focusedFields["email"] || form.email
                        ? "-translate-y-6 scale-90 text-brand-indigo dark:text-brand-teal bg-white dark:bg-slate-999 px-1.5"
                        : ""
                    }`}
                  >
                    Email Address *
                  </label>
                </div>
              </div>

              <div className="relative">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  onFocus={() => handleFocus("subject")}
                  onBlur={(e) => handleBlur("subject", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none focus:border-brand-indigo dark:focus:border-brand-teal focus:ring-1 focus:ring-brand-indigo/35 transition-all duration-300"
                />
                <label
                  htmlFor="subject"
                  className={`absolute left-4 top-3.5 text-slate-400 pointer-events-none transition-all duration-300 text-sm origin-left ${
                    focusedFields["subject"] || form.subject
                      ? "-translate-y-6 scale-90 text-brand-indigo dark:text-brand-teal bg-white dark:bg-slate-999 px-1.5"
                      : ""
                  }`}
                >
                  Subject
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus("message")}
                  onBlur={(e) => handleBlur("message", e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none focus:border-brand-indigo dark:focus:border-brand-teal focus:ring-1 focus:ring-brand-indigo/35 transition-all duration-300 resize-none"
                />
                <label
                  htmlFor="message"
                  className={`absolute left-4 top-3.5 text-slate-400 pointer-events-none transition-all duration-300 text-sm origin-left ${
                    focusedFields["message"] || form.message
                      ? "-translate-y-6 scale-90 text-brand-indigo dark:text-brand-teal bg-white dark:bg-slate-999 px-1.5"
                      : ""
                  }`}
                >
                  Message *
                </label>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <div className="w-full sm:w-auto">
                  <AnimatePresence mode="wait">
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center space-x-2 text-rose-500 font-medium text-sm"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </motion.div>
                    )}
                    {status === "success" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center space-x-2 text-emerald-500 font-medium text-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Message sent successfully!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className={`px-8 py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer w-full sm:w-auto shadow-md ${
                    status === "success"
                      ? "bg-emerald-500 shadow-emerald-500/10 cursor-default"
                      : "bg-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 hover:bg-slate-800"
                  }`}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Sent!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
export default Contact;
