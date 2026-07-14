import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Skills } from "../components/Skills";
import { Projects } from "../components/Projects";
import { Experience } from "../components/Experience";
import { Education } from "../components/Education";
import { Contact } from "../components/Contact";

export function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Helmet>
        <title>Abhishek Singh | Python Full Stack Developer Portfolio</title>
        <meta name="description" content="Welcome to the professional portfolio of Abhishek Singh, Python Full Stack Developer. Specialized in building Python, Flask, React, and PostgreSQL systems." />
        <meta name="keywords" content="Abhishek Singh, Python Developer, Full Stack Developer, React Developer, Flask, PostgreSQL, Portfolio" />
        <meta property="og:title" content="Abhishek Singh | Python Full Stack Developer Portfolio" />
        <meta property="og:description" content="View featured projects, technical competencies, and educational history of Abhishek Singh." />
        <meta property="og:type" content="website" />
      </Helmet>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </motion.div>
  );
}
export default Home;
