import { Variants, motion } from "framer-motion"
import { Globe, Server, Database, Cloud } from "lucide-react"

interface SkillItem {
  name: string
  icon: React.ReactNode
  techs: string[]
  levels?: Record<string, number>
}

export const Skills = ({
  containerVariants,
  itemVariants,
}: {
  containerVariants: Variants
  itemVariants: Variants
}) => {

  return (
    <motion.section
      id="skills"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="py-24 bg-gradient-to-br from-indigo-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header z gradientem */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-base font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            Technical Expertise
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-800 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent mb-4">
            Skills & Technologies
          </h3>
          <p className="text-indigo-700 dark:text-gray-300 max-w-2xl mx-auto">
            Technologies and tools I work with to build scalable, modern applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group bg-white/80 dark:bg-gray-800/85 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-indigo-500 dark:border-indigo-400 hover:border-indigo-600"
            >
              {/* Ikona z gradientem i animacją */}
              <div className="text-indigo-600 dark:text-indigo-400 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="p-3 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-gray-700 dark:to-gray-600 rounded-xl">
                  {skill.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-indigo-900 dark:text-white text-center mb-4">
                {skill.name}
              </h3>
              
              {/* Lista technologii z progresem */}
              <div className="space-y-3">
                {skill.techs.map((tech) => (
                  <div key={tech} className="flex flex-col gap-1">
                    <div className="flex justify-between items-center text-xs text-indigo-700 dark:text-gray-300">
                      <span className="font-medium">{tech}</span>
                      <span className="text-indigo-400 dark:text-indigo-400">{skill.levels?.[tech] || "90"}%</span>
                    </div>
                    <div className="w-full bg-indigo-100 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.levels?.[tech] || 90}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className="bg-gradient-to-r from-indigo-500 to-indigo-600 dark:from-indigo-400 dark:to-cyan-400 h-1.5 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dodatkowa sekcja - Years of experience */}
        <motion.div 
          variants={itemVariants}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-md border dark:border-gray-700/50">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{stat.value}</div>
              <div className="text-sm text-indigo-700 dark:text-gray-300 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}

const skills: SkillItem[] = [
  {
    name: "Frontend",
    icon: <Globe className="w-6 h-6" />,
    techs: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    levels: { "React": 90, "Next.js": 85, "TypeScript": 85, "Tailwind CSS": 95 }
  },
  {
    name: "Backend",
    icon: <Server className="w-6 h-6" />,
    techs: ["Node.js", "Python", "Nest.js", "Express"],
    levels: { "Node.js": 90, "Python": 85, "Nest.js": 80, "Express": 90 }
  },
  {
    name: "Database",
    icon: <Database className="w-6 h-6" />,
    techs: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
    levels: { "PostgreSQL": 85, "MongoDB": 80, "MySQL": 85, "Redis": 75 }
  },
  {
    name: "DevOps & Cloud",
    icon: <Cloud className="w-6 h-6" />,
    techs: ["Docker", "AWS", "CI/CD", "Linux"],
    levels: { "Docker": 85, "AWS": 80, "CI/CD": 85, "Linux": 90 }
  }
]

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "30+", label: "Projects Completed" },
  { value: "15+", label: "Happy Clients" },
  { value: "24/7", label: "Support" }
]
