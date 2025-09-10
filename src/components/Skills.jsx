import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    "Java", "Spring Boot", "MySQL", "Hibernate",
    "REST API", "JavaScript", "HTML5", "CSS3", "Git", "Docker",
    "JDBC", "MicroServices","Spring Tool Suite", "Eclipse IDE","VS Code","MySQL Workbench"
  ];

  return (
    <section id="skills" className="min-h-screen flex flex-col justify-center items-center bg-carbon">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-petrona mb-10"
      >
        Skills
      </motion.h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 px-6 max-w-4xl">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="glass p-4 rounded-lg text-center text-gray-200 hover:text-petrona transition"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
