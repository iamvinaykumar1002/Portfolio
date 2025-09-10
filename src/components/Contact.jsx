import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center items-center bg-carbon">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-petrona mb-10"
      >
        Contact Me
      </motion.h2>
      <form className="glass p-6 rounded-lg w-full max-w-md space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-3 rounded bg-transparent border border-gray-500 text-white" />
        <input type="email" placeholder="Your Email" className="w-full p-3 rounded bg-transparent border border-gray-500 text-white" />
        <textarea placeholder="Your Message" rows="5" className="w-full p-3 rounded bg-transparent border border-gray-500 text-white"></textarea>
        <button className="w-full bg-petrona text-black py-3 rounded font-bold hover:opacity-80 transition">Send</button>
      </form>
    </section>
  );
}
