import { motion, Variants } from "framer-motion"
import Image from "next/image"

export const About = ({
  containerVariants,
  itemVariants,
}: {
  containerVariants: Variants
  itemVariants: Variants
}) => {
  return (
    <motion.section
      id="about"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="py-24 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-base font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
            About Me
          </h2>
          <h1 className="mt-2 text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Crafting Digital Experiences That Matter
          </h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            I build high-performance, scalable, and user-centric web applications using modern web technologies.
          </p>
        </motion.div>

        {/* Image Section */}
        <motion.div variants={itemVariants} className="flex justify-center mb-16">
          <div className="relative w-64 h-64 p-3 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl transform hover:scale-[1.02] transition duration-500 border-t-8 border-indigo-600/80 dark:border-indigo-500">
            <Image
              src="/me.jpg"
              alt="My portrait"
              fill
              className="rounded-2xl object-cover"
            />
          </div>
        </motion.div>

        {/* Core Skills/Pillars Section */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mb-16">
          
          {/* Skill Card 1 */}
          <motion.div variants={itemVariants} className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border-t-4 border-indigo-500">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Full-Stack Development</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
              Proficient in the MERN stack, handling everything from robust database design to seamless front-end rendering.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">React</span>
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">Node.js</span>
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">Express</span>
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">Next.js</span>
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">Nest.js</span>
            </div>
          </motion.div>

          {/* Skill Card 2 */}
          <motion.div variants={itemVariants} className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border-t-4 border-indigo-500">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">UI/UX Implementation</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
              Translating complex designs into pixel-perfect, responsive, and intuitive user interfaces.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">Tailwind CSS</span>
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">Framer Motion</span>
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">Figma</span>
            </div>
          </motion.div>

          {/* Skill Card 3 */}
          <motion.div variants={itemVariants} className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border-t-4 border-indigo-500">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Cloud & Backend</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
              Building scalable backends optimized for modern cloud environments, ensuring high uptime and reliability.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">AWS/Azure</span>
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">PostgreSQL</span>
              <span className="text-xs font-medium bg-indigo-100 dark:bg-gray-700 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full">REST/GraphQL</span>
            </div>
          </motion.div>
        </div>

        {/* Call to Action (CTA) */}
        <motion.div variants={itemVariants} className="text-center p-10 bg-indigo-700 dark:bg-indigo-900 rounded-xl shadow-2xl transition-colors duration-300">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to build something incredible?</h3>
          <p className="text-indigo-200 mb-6 max-w-2xl mx-auto">
            Whether it&apos;s a complex enterprise tool or a beautiful marketing site, let&apos;s discuss how I can bring your vision to life.
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center px-10 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-indigo-500 hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out transform hover:scale-105"
          >
            Get In Touch
          </a>
        </motion.div>

      </div>
    </motion.section>
  )
}
