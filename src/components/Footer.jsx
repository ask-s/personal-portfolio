import { Github, Linkedin, Twitter, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo } from "../data/portfolioData";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = [
    { icon: Github, url: personalInfo.github, label: "GitHub" },
    { icon: Linkedin, url: personalInfo.linkedin, label: "LinkedIn" },
    { icon: Twitter, url: personalInfo.twitter, label: "Twitter" }
  ];

  return (
    <footer className="relative bg-slate-950 text-slate-400 py-16 border-t border-slate-900 overflow-hidden font-inter">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-indigo/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div className="space-y-4">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-2xl font-bold tracking-widest font-outfit text-white"
          >
            AR<span className="text-brand-indigo">.</span>
          </Link>
          <p className="text-sm text-slate-400 max-w-sm">
            {personalInfo.bio}
          </p>
          <div className="flex space-x-3 pt-2">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-white transition-all duration-300"
                  aria-label={social.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-white font-bold font-outfit text-base uppercase tracking-wider">Quick Links</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm font-medium">
            <li>
              <button onClick={() => handleLinkClick("hero")} className="hover:text-white transition-colors cursor-pointer">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("about")} className="hover:text-white transition-colors cursor-pointer">
                About
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("skills")} className="hover:text-white transition-colors cursor-pointer">
                Skills
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("projects")} className="hover:text-white transition-colors cursor-pointer">
                Projects
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("education")} className="hover:text-white transition-colors cursor-pointer">
                Education
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("contact")} className="hover:text-white transition-colors cursor-pointer">
                Contact
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-white font-bold font-outfit text-base uppercase tracking-wider">Contact Info</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-brand-indigo" />
              <a href={`mailto:${personalInfo.email}`} className="hover:text-white transition-colors">
                {personalInfo.email}
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-brand-teal" />
              <span>{personalInfo.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>&copy; {currentYear} Abhishek Singh. All rights reserved.</p>
        <p>
          Built with React 19, Tailwind CSS v4 & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
export default Footer;
