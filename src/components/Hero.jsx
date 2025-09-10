import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center animated-bg">
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold text-petrona"
      >
        VINAY G
      </motion.h1>
      <p className="mt-4 text-lg text-gray-300"> Java Full Stack Developer | Java Backend Developer | Spring Boot | REST API's | Hibernate | React.js | MySQL </p>
      <div className="mt-6 flex gap-4">
        <a href="/resume.pdf"  target="_blank" className="px-6 py-2 glass rounded hover:bg-petrona hover:text-black transition">Download Resume</a>
        <a href="#contact" className="px-6 py-2 glass rounded hover:bg-petrona hover:text-black transition">Contact Me</a>
      </div>
    </section>
  );
}
