import { motion, Variants } from "framer-motion"
import { ExternalLink, Github, Folder } from "lucide-react"

export const Projects = ({
  containerVariants,
  itemVariants,
}: {
  containerVariants: Variants
  itemVariants: Variants
}) => {
  return (
    <motion.section
      id="projects"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="py-24 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-base font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
            Portfolio
          </h2>
          <h3 className="mt-2 text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Featured Projects
          </h3>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A selection of recent works, side projects, and full-stack applications I&apos;ve built.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="flex flex-col justify-between bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-indigo-100 dark:border-gray-700/60 transition-all duration-300 group"
            >
              <div>
                {/* Project Header / Icon bar */}
                <div className="p-6 pb-4 flex justify-between items-center bg-gradient-to-r from-indigo-50/50 to-cyan-50/50 dark:from-gray-800 dark:to-gray-700/50 border-b border-indigo-50 dark:border-gray-700">
                  <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    <Folder className="w-6 h-6" />
                  </div>
                  <div className="flex space-x-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h4 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Technologies footer */}
              <div className="p-6 pt-0">
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-gray-700/60">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-indigo-50 dark:bg-gray-700/70 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

const projectsList = [
  {
    title: "Speech Recognition App",
    category: "AI & Audio Processing",
    description: "Advanced voice recognition and audio processing tool built in Python, saving recordings to temp_input.wav for seamless transcription and commands.",
    tags: ["Python", "Speech Recognition", "Audio Processing", "AI"],
    githubUrl: "https://github.com/caesarKom/agent-ai",
    liveUrl: "#",
  },
  {
    title: "E-Commerce Platform",
    category: "Full Stack",
    description: "A full-featured online store with Stripe payment gateway, product filtering, user authentication, and admin dashboard.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Stripe"],
    githubUrl: "https://github.com/caesarKom",
    liveUrl: "#",
  },
  {
    title: "AI Task Manager",
    category: "SaaS Application",
    description: "Smart task management application powered by AI to automatically prioritize, categorize, and schedule your daily workflow.",
    tags: ["React", "Node.js", "OpenAI API", "MongoDB", "Express"],
    githubUrl: "https://github.com/caesarKom",
    liveUrl: "#",
  },
  {
    title: "Real-Time Chat App",
    category: "WebSockets",
    description: "Instant messaging web application supporting rooms, direct messaging, typing indicators, and file sharing.",
    tags: ["TypeScript", "Socket.io", "React", "Node.js", "Redis"],
    githubUrl: "https://github.com/caesarKom",
    liveUrl: "#",
  },
  {
    title: "DevOps Metrics Dashboard",
    category: "Cloud & Monitoring",
    description: "Internal analytics and monitoring dashboard for tracking server performance, CI/CD pipeline statuses, and cloud resource usage.",
    tags: ["Next.js", "Docker", "AWS", "Tailwind CSS"],
    githubUrl: "https://github.com/caesarKom",
    liveUrl: "#",
  },
]
