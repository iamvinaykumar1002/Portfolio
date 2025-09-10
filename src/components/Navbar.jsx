import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Navbar() {
  const links = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Contact"];

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full glass bg-carbon z-50"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-petrona">VINAY G</h1>
        <ul className="flex gap-6">
          {links.map(link => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} className="hover:text-petrona transition">{link}</a>
            </li>
          ))}
        </ul>
        <div className="flex gap-4 text-xl">
          <a href="https://www.linkedin.com/in/vinay-g-0b509027b/" target="_blank"><FaLinkedin /></a>
          <a href="https://github.com/iamvinaykumar1002" target="_blank"><FaGithub /></a>
        </div>
      </div>
    </motion.nav>
  );
}
