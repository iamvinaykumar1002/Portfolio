import { motion } from "framer-motion";

export default function Education() {
  const education = [
    {
      degree: "B.Tech in Computer Science",
      institution: "Acharya Institute of Technology",
      year: "2020 - 2024",
      percent: "CGPA: 7.8"
    },
    {
      degree: "XIIth",
      institution: "Gnana Jyothi College",
      year: "2018 - 2020",
      percent: "88%"
    },
    {
      degree: "Xth",
      institution: "Sri Chaitanya Techno School",
      year: "2018",
      percent: "77%"
    },
  ];

  return (
    <section id="education" className="min-h-screen flex flex-col justify-center items-center bg-carbon">
      <h2 className="text-3xl font-bold text-petrona mb-10">Education</h2>
      <div className="max-w-4xl space-y-6 px-6">
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-lg"
          >
            <h3 className="text-xl font-bold">{edu.degree}</h3>
            <p className="text-gray-400">{edu.institution} | {edu.year} | {edu.percent}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
