import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./About";

const experiences = [
  {
    company: "BhojSoft Solutions",
    role: "Frontend Developer",
    period: "Dec 2025 — Present",
    points: [
      "Built responsive React.js interfaces with reusable component architecture.",
      "Integrated REST APIs and handled complex state management.",
      "Developed reusable, accessible UI components used across products.",
      "Collaborated with backend teams to define API contracts.",
      "Improved maintainability and UI consistency across modules.",
    ],
  },
  {
    company: "Freelance Web Developer",
    role: "Self Employed",
    period: "June 2025 — Dec 2025",
    points: [
      "Developed responsive websites using React and TypeScript.",
      "Integrated REST APIs and backend services.",
      "Implemented authentication and database integration.",
      "Deployed applications using Vercel.",
      "Improved maintainability and UI consistency across modules.",
    ],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-16 sm:py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Heading */}
        <SectionHeading
          eyebrow="// Career"
          title="Work"
          gradient="Experience"
        />

        {/* Timeline */}
        <div className="max-w-5xl mx-auto mt-10 sm:mt-12 relative">

          {/* Timeline Line */}
          <div
            className="absolute left-[7px] md:left-1/2 top-2 bottom-2
            w-px md:-translate-x-1/2"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--neon-blue), var(--neon-purple), transparent)",
            }}
          />

          <div className="space-y-7 md:space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                }}
                className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-0 md:left-1/2 top-5
                  -translate-x-1/2 z-10"
                >
                  <div
                    className="w-[15px] h-[15px] rounded-full
                    border-[3px] border-background
                    animate-pulse-glow"
                    style={{
                      background: "var(--gradient-primary)",
                    }}
                  />
                </div>

                {/* Experience Card */}
                <div
                  className={`
                    pl-7 md:pl-0
                    ${
                      i % 2 === 0
                        ? "md:col-start-1 md:pr-10"
                        : "md:col-start-2 md:pl-10"
                    }
                  `}
                >
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="glass rounded-2xl p-4 sm:p-5
                    hover:border-primary/40 transition-colors"
                  >
                    {/* Header */}
                    <div className="flex items-start gap-3">

                      <div
                        className="w-10 h-10 rounded-xl
                        flex items-center justify-center shrink-0"
                        style={{
                          background: "var(--gradient-primary)",
                        }}
                      >
                        <Briefcase className="w-5 h-5 text-primary-foreground" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-bold font-display leading-snug">
                          {exp.role}
                        </h3>

                        <p className="text-sm sm:text-base text-primary font-semibold mt-0.5">
                          {exp.company}
                        </p>

                        <p className="text-xs text-muted-foreground font-mono mt-1">
                          {exp.period}
                        </p>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-border/60 my-4" />

                    {/* Responsibilities */}
                    <ul className="space-y-2.5">
                      {exp.points.map((point, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2.5
                          text-xs sm:text-sm text-muted-foreground leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-primary
                            mt-0.5 shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Empty column for alternating desktop timeline */}
                {i % 2 === 0 && (
                  <div className="hidden md:block md:col-start-2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
