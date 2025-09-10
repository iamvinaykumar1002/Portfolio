import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Java Full Stack Intern",
      company: "KodNest Technologies Pvt Ltd",
      duration: "Aug 2024 - Mar 2025",
      desc: "Gained hands-on experience in Java (JDBC, Hibernate, Servlets, Spring Boot), frontend technologies (HTML, CSS, JavaScript, React.js), and database management using MySQL at KodNest. Developed a fully functional e-commerce website, implementing features like product catalog management, user authentication, and secure payment integration, showcasing expertise in full-stack development."
    },
    {
      role: "Web Development Intern",
      company: "BharatIntern",
      duration: "Sep 2023 - Oct 2023",
      desc: `Gained hands-on experience in front-end web development. Leveraged HTML, CSS, and JavaScript to build and enhance 
            web projects, including a Netflix clone, a personal portfolio website, and other interactive applications. Developed 
            responsive and user-friendly interfaces, optimized website performance, and collaborated with the team to meet project 
            requirements and deliver high-quality web solutions. Strengthened skills in web design, problem-solving, and cross-browser 
            compatibility during the internship.`
    },
  ];

  return (
    <section id="experience" className="min-h-screen flex flex-col justify-center items-center bg-carbon">
      <h2 className="text-3xl font-bold text-petrona mb-10">Experience</h2>
      <div className="max-w-4xl space-y-6 px-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-lg"
          >
            <h3 className="text-xl font-bold">{exp.role}</h3>
            <p className="text-gray-400">{exp.company} | {exp.duration}</p>
            <p className="mt-2 text-gray-300">{exp.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
