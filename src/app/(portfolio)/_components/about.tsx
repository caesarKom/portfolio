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
      viewport={{ once: true, amount: 0.2 }}
      className="py-28 bg-gradient-to-b from-white via-indigo-50/30 to-gray-50 dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950/80 uppercase mb-3 shadow-sm">
            Professional Profile
          </span>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-gray-900 dark:text-white">
            Driven by Passion for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">Code & Logic</span>
          </h2>
          <p className="mt-4 text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I don&apos;t just write code—I explore the boundaries of technology. From systems programming to advanced web apps and speech recognition systems.
          </p>
        </motion.div>

        {/* Main Content Grid with Photo & Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Portrait Column */}
          <motion.div variants={itemVariants} className="lg:col-span-4 flex justify-center">
            <div className="relative w-72 h-80 p-3 bg-white dark:bg-gray-800/90 rounded-3xl shadow-2xl transform hover:scale-[1.02] transition duration-500 border border-indigo-100 dark:border-gray-700">
              <Image
                src="/me.jpg"
                alt="Cezary WebDeveloper portrait"
                fill
                className="rounded-2xl object-cover"
              />
            </div>
          </motion.div>

          {/* Bio & Philosophy Column */}
          <motion.div variants={itemVariants} className="lg:col-span-8 space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Polyglot Developer & Problem Solver
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base lg:text-lg">
              My journey in software engineering spans a profound fascination across multiple ecosystems. Whether I am architecting robust software in <strong className="text-indigo-600 dark:text-indigo-400">C, C++, or C#</strong>, engineering intelligent audio and speech processing solutions in <strong className="text-indigo-600 dark:text-indigo-400">Python</strong>, or building fluid interactive interfaces with <strong className="text-indigo-600 dark:text-indigo-400">JavaScript and TypeScript</strong>—every language is a tool to turn complex ideas into elegant realities.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base lg:text-lg">
              I believe in clean architecture, performance optimization, and continuous learning. When facing a challenge, I dive deep into the fundamentals to engineer solutions that are both scalable and maintainable.
            </p>

            {/* Quick highlight tags */}
            <div className="pt-2 flex flex-wrap gap-3">
              <span className="px-3.5 py-1.5 bg-indigo-50 dark:bg-gray-800 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-semibold border border-indigo-200/60 dark:border-gray-700">⚡ Low-Level & Systems (C / C++)</span>
              <span className="px-3.5 py-1.5 bg-indigo-50 dark:bg-gray-800 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-semibold border border-indigo-200/60 dark:border-gray-700">🎙️ Speech Recognition & Python</span>
              <span className="px-3.5 py-1.5 bg-indigo-50 dark:bg-gray-800 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-semibold border border-indigo-200/60 dark:border-gray-700">💻 Modern Web (TS / JS / Next.js)</span>
            </div>
          </motion.div>

        </div>

        {/* Core Expertise Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1 */}
          <motion.div variants={itemVariants} className="p-8 bg-white dark:bg-gray-800/80 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 border-t-4 border-indigo-600 dark:border-indigo-500">
            <div className="text-3xl mb-4">⚙️</div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Systems & Desktop</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Deep understanding of memory management, algorithms, and application architecture using C, C++, and C#.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={itemVariants} className="p-8 bg-white dark:bg-gray-800/80 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 border-t-4 border-violet-600 dark:border-violet-500">
            <div className="text-3xl mb-4">🧠</div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">AI & Audio Processing</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Building intelligent automation, speech recognition pipelines, and Python-based data solutions.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={itemVariants} className="p-8 bg-white dark:bg-gray-800/80 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 border-t-4 border-indigo-500 dark:border-indigo-400">
            <div className="text-3xl mb-4">🌐</div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Web Engineering</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Creating responsive, high-performance web applications with React, TypeScript, and Tailwind CSS.
            </p>
          </motion.div>

        </div>

        {/* Call to Action */}
        <motion.div variants={itemVariants} className="text-center p-12 bg-gradient-to-r from-indigo-600 to-violet-700 dark:from-indigo-900 dark:to-violet-950 rounded-3xl shadow-2xl text-white">
          <h3 className="text-3xl font-extrabold mb-4">Let&apos;s build the future together</h3>
          <p className="text-indigo-100 mb-8 max-w-2xl mx-auto text-lg">
            Got an ambitious project, a complex backend challenge, or a modern web idea? Let&apos;s talk about how my diverse stack can help you succeed.
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center px-10 py-4 border border-transparent text-base font-bold rounded-full shadow-lg text-indigo-900 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition duration-200 transform hover:scale-105"
          >
            Start a Conversation
          </a>
        </motion.div>

      </div>
    </motion.section>
  )
}
