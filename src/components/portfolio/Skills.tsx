
import { motion } from "framer-motion";
import { SectionHeading } from "./About";
import {
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react";

import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiPython,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVite,
  SiVercel,
} from "react-icons/si";

// Skill Categories
const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building modern, responsive and interactive user interfaces.",
    Icon: Code2,
    color: "var(--neon-blue)",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
    ],
  },
  {
    title: "Backend Development",
    description: "Developing APIs, authentication and server-side applications.",
    Icon: Server,
    color: "var(--neon-purple)",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#ffffff" },
      { name: "Django", icon: SiDjango, color: "#44B78B" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
    ],
  },
  {
    title: "Database Management",
    description: "Working with databases, data modeling and queries.",
    Icon: Database,
    color: "var(--neon-cyan)",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    title: "Tools & Deployment",
    description: "Tools and platforms for development, testing and deployment.",
    Icon: Wrench,
    color: "var(--neon-pink)",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
    ],
  },
];

// Technology marquee
const marqueeStack = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Express", icon: SiExpress, color: "#ffffff" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Django", icon: SiDjango, color: "#44B78B" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Redux", icon: SiRedux, color: "#764ABC" },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative py-16 sm:py-20 overflow-hidden"
    >
      {/* Background Effects */}
      <div
        className="absolute top-0 right-0 w-[350px] h-[350px]
        sm:w-[500px] sm:h-[500px] rounded-full blur-[140px]
        opacity-15 pointer-events-none"
        style={{ background: "var(--neon-blue)" }}
      />

      <div
        className="absolute bottom-0 left-0 w-[300px] h-[300px]
        rounded-full blur-[130px] opacity-10 pointer-events-none"
        style={{ background: "var(--neon-purple)" }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Heading */}
        <SectionHeading
          eyebrow="// Tech Stack"
          title="Skills &"
          gradient="Tools"
        />

        <p className="text-sm sm:text-base text-muted-foreground
        text-center max-w-2xl mx-auto mt-3">
          Technologies and tools I use to build modern,
          scalable and responsive web applications.
        </p>

        {/* Skill Ecosystem */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5
        mt-10 sm:mt-12 max-w-5xl mx-auto">

          {skillCategories.map((category, index) => {
            const Icon = category.Icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-5 sm:p-6
                relative overflow-hidden group
                hover:border-primary/40 transition-colors"
              >
                {/* Card Glow */}
                <div
                  className="absolute -top-20 -right-20
                  w-40 h-40 rounded-full blur-3xl
                  opacity-15 group-hover:opacity-30
                  transition-opacity pointer-events-none"
                  style={{ background: category.color }}
                />

                <div className="relative z-10">

                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-5">

                    <div
                      className="w-11 h-11 rounded-xl
                      flex items-center justify-center shrink-0"
                      style={{
                        background: `color-mix(in srgb, ${category.color} 15%, transparent)`,
                        color: category.color,
                      }}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg
                      font-bold font-display">
                        {category.title}
                      </h3>

                      <p className="text-xs text-muted-foreground mt-0.5">
                        {category.skills.length} Technologies
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm
                  text-muted-foreground leading-relaxed mb-5">
                    {category.description}
                  </p>

                  {/* Technology Chips */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => {
                      const SkillIcon = skill.icon;

                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.3,
                            delay: skillIndex * 0.04,
                          }}
                          whileHover={{ y: -3, scale: 1.03 }}
                          className="inline-flex items-center gap-2
                          rounded-lg border border-border/70
                          bg-secondary/30 px-3 py-2
                          text-xs sm:text-sm font-medium
                          hover:border-primary/40
                          hover:bg-secondary/60 transition-colors"
                        >
                          <SkillIcon
                            size={16}
                            style={{
                              color: skill.color,
                              filter: `drop-shadow(0 0 4px ${skill.color}55)`,
                            }}
                          />

                          <span>{skill.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Technology Marquee */}
        <div className="mt-12 sm:mt-16 relative overflow-hidden">

          <div className="mb-5 text-center">
            <p className="text-xs font-mono text-muted-foreground">
              // Technologies I work with
            </p>
          </div>

          {/* Gradient Edges */}
          <div
            className="absolute left-0 top-0 bottom-0
            w-12 sm:w-24 z-10 pointer-events-none
            bg-gradient-to-r from-background to-transparent"
          />

          <div
            className="absolute right-0 top-0 bottom-0
            w-12 sm:w-24 z-10 pointer-events-none
            bg-gradient-to-l from-background to-transparent"
          />

          <div className="flex animate-marquee whitespace-nowrap
          gap-3 sm:gap-4 w-max">
            {[...marqueeStack, ...marqueeStack].map((tech, index) => {
              const Icon = tech.icon;

              return (
                <div
                  key={`${tech.name}-${index}`}
                  className="inline-flex items-center gap-2.5
                  glass rounded-full px-4 sm:px-5 py-2.5
                  font-mono text-xs sm:text-sm font-semibold"
                >
                  <Icon
                    size={18}
                    style={{
                      color: tech.color,
                      filter: `drop-shadow(0 0 5px ${tech.color})`,
                    }}
                  />

                  <span>{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
