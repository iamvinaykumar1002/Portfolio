import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      name: "SalesSavvy E-commerce",
      desc: `Developed an e-commerce application using 
            Spring Boot for the backend, React + vite for the frontend, and MySQL for database management. Implemented JWT- 
            based authentication for secure login and registration functionalities improving security. Designed and implemented 
            RESTful APIs for customer-facing features, including a home page, cart page and integrated Razorpay for seamless 
            payment processing. Built an admin interface with login capabilities and controls for managing the platform.`,
      link: "https://github.com/iamvinaykumar1002/Sales-Savvy"
    },
    {
      name: "Disease Detection App",
      desc: `This machine learning project aims to predict diseases based 
            on a user's blood report data. Leveraging training data from Kaggle, the model is trained to identify various diseases 
            using advanced algorithms. The core algorithms employed in this project are Random Forest and XG Boost, both known 
            for their high accuracy and efficiency in predictive analytics. This tool can serve as a valuable asset in the healthcare 
            domain, aiding in early detection and diagnosis of multiple diseases.`,
      link: "https://github.com/iamvinaykumar1002/MultipleDiseaseDetection"
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center items-center bg-carbon">
      <h2 className="text-3xl font-bold text-petrona mb-10">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8 px-6 max-w-5xl">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-lg"
          >
            <h3 className="text-xl font-bold text-petrona mb-2">{p.name}</h3>
            <p className="text-gray-300 mb-4">{p.desc}</p>
            <a href={p.link} className="text-petrona hover:underline">View Project →</a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
