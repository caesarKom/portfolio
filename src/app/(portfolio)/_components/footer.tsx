import { motion } from "framer-motion"

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-8 bg-blue-900 dark:bg-gray-950 text-center transition-colors duration-300 border-t dark:border-gray-800"
    >
      <p className="text-blue-200 dark:text-gray-400">
        © {currentYear} Cezary WebDeveloper. Crafted with passion and precision.
      </p>
    </motion.footer>
  )
}
