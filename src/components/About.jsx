import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center bg-carbon">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl px-6 text-center"
      >
        <h2 className="text-3xl font-bold text-petrona mb-6">About Me</h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          I am a passionate Java Backend Developer skilled in Spring Boot, MySQL, and REST API development.
          I love solving real-world problems through clean, efficient code and collaborating on impactful projects.
          Completed comprehensive training in enterprise Java development with hands-on project experience in e-commerce application.
          Demonstrated ability to learn quickly, solve complex problems, and deliver high-quality code.
          Actively seeking entry-level Java Backend or Full-Stack Developer position to contribute fresh perspectives and grow technical expertise.
        </p>
      </motion.div>
    </section>
  );
}
