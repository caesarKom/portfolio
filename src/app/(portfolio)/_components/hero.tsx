import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

export const Hero: React.FC = () => (
  <motion.section
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1 }}
    className="container mx-auto px-6 py-20 text-center"
    role="banner"
    aria-label="Hero Section"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="max-w-4xl mx-auto"
    >
      <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 dark:from-indigo-400 dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent">
        Full Stack & Polyglot Developer
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-xl md:text-2xl text-blue-800 dark:text-gray-300 mb-8 leading-relaxed"
      >
        Passionate about systems programming in C/C++/C#, backend intelligence with Python, and cutting-edge web development.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="flex justify-center space-x-6"
      >
        {[
          { icon: <Github className="w-6 h-6" />, href: "https://github.com/caesarKom" },
          { icon: <Linkedin className="w-6 h-6" />, href: "#" },
          { icon: <Mail className="w-6 h-6" />, href: "#contact" },
        ].map((social, i) => (
          <motion.a
            key={i}
            href={social.href}
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-white/70 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-lg text-blue-600 dark:text-indigo-400 hover:text-blue-800 dark:hover:text-indigo-200 hover:bg-white/90 dark:hover:bg-gray-700 transition-all duration-300"
            aria-label={social.href.includes("github") ? "GitHub" : social.href.includes("linkedin") ? "LinkedIn" : "Email"}
          >
            {social.icon}
          </motion.a>
        ))}
      </motion.div>
    </motion.div>
  </motion.section>
);
