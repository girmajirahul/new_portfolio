import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Github,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Sparkles,
} from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { SectionHeading } from "./About";

const projects = [
  {
    title: "Blog - Content Management System",
    subtitle: "A platform for publishing ideas.",
    desc: "A full-stack blogging platform where users can create, manage and publish technical articles with authentication and content management features.",
    category: "Full Stack Application",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    image: "/projects/blog-cms.png",
    accent: "var(--neon-blue)",
    github: "https://github.com",
    demo: "https://blog-frontend-rahul.vercel.app",
    number: "01",
    orientation: "landscape",
  },
  {
    title: "Portfolio Website",
    subtitle: "A digital space to showcase my work.",
    desc: "A modern developer portfolio featuring interactive animations, responsive layouts and a premium visual experience.",
    category: "Personal Project",
    stack: ["React.js", "Tailwind CSS", "Framer Motion"],
    image: "/projects/portfolio.png",
    accent: "var(--neon-purple)",
    github: "https://github.com/girmajirahul/new_portfolio",
    demo: "https://girmaji-rahul.vercel.app/",
    number: "02",
    orientation: "portrait",
  },
  {
    title: "Online Job Portal",
    subtitle: "Connecting opportunities with talent.",
    desc: "A MERN-stack job portal that allows users to explore job opportunities and manage job listings through authentication and job management features.",
    category: "Full Stack Application",
    stack: ["React.js", "Express.js", "MongoDB", "Node.js"],
    image: "/projects/job-portal.png",
    accent: "var(--neon-cyan)",
    github: "https://github.com/girmajirahul/JobFrontend",
    demo: "https://jobboard-rahul.vercel.app/",
    number: "03",
    orientation: "landscape",
  },
  {
    title: "Vasisth Travel Finance",
    subtitle: "Smart financial management for travel.",
    desc: "A web application focused on travel finance, helping users manage and organize travel-related financial information through a modern web interface.",
    category: "Web Application",
    stack: ["React.js", "JavaScript", "Tailwind CSS"],
    image: "/projects/vasisth-travel-finance.png",
    accent: "var(--neon-purple)",
    github: "",
    demo: "https://vasisth-travel-finance-eta.vercel.app/",
    number: "04",
    orientation: "landscape",
  },
] as const;

const featuredProject = {
  title: "Utkarsh Ladies Tailor",
  subtitle: "Bringing traditional craftsmanship into the digital world.",
  desc: "A business website developed to establish an online presence for a local ladies tailoring business. Designed to showcase tailoring services, designer blouse collections and make customer enquiries easier through WhatsApp.",
  category: "Freelance Client Project",
  role: "Freelance Web Developer",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
  image: "/projects/utkarshladiestailor.png",
  accent: "var(--neon-cyan)",
  demo: "https://utkarshladiestailor.vercel.app/",
};

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function ProjectImage({
  image,
  title,
  accent,
  className = "",
}: {
  image: string;
  title: string;
  accent: string;
  className?: string;
}) {
  return (
    <div
      className={`group relative isolate overflow-hidden rounded-xl bg-background ${className}`}
      style={{ background: `linear-gradient(145deg, ${accent}18, transparent 70%)` }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <img
        src={image}
        alt={`${title} website preview`}
        loading="lazy"
        decoding="async"
        className="relative z-10 h-full w-full object-contain p-2 transition-transform duration-500 sm:p-3 group-hover:scale-[1.02]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent px-3 pb-3 pt-8 opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100">
        <span className="font-mono text-[9px] uppercase tracking-widest text-white">
          Project Preview
        </span>
        <ArrowUpRight size={15} className="text-white" />
      </div>
    </div>
  );
}

function FeaturedProject() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [1, -1]), {
    stiffness: 150,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-1, 1]), {
    stiffness: 150,
    damping: 25,
  });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetMouse = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="rounded-2xl border border-border/70 bg-card/20 p-3 sm:p-5 lg:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-border/70 pb-3">
        <span className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:text-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Featured Client Project
        </span>
        <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
          01 / 2026
        </span>
      </div>

      <div className="grid items-center gap-5 md:grid-cols-[1.15fr_0.85fr] md:gap-7 lg:gap-9">
        <div className="min-w-0">
          <ProjectImage
            image={featuredProject.image}
            title={featuredProject.title}
            accent={featuredProject.accent}
            className="aspect-[16/10] w-full"
          />
          <div className="mt-2 flex items-center justify-between gap-2 text-[9px] uppercase tracking-wider text-muted-foreground">
            <span>Live Project</span>
            <span className="flex items-center gap-1.5 text-green-400">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              Available Online
            </span>
          </div>
        </div>

        <div className="min-w-0 py-1">
          <span className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-primary">
            <BriefcaseBusiness size={13} />
            {featuredProject.category}
          </span>
          <h3 className="mb-2 break-words font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            {featuredProject.title}
          </h3>
          <p className="mb-3 text-sm leading-6 text-muted-foreground">
            {featuredProject.subtitle}
          </p>
          <p className="mb-4 text-xs leading-6 text-muted-foreground sm:text-sm">
            {featuredProject.desc}
          </p>

          <div className="mb-4 border-t border-border/70 pt-3">
            <span className="mb-1.5 block text-[9px] uppercase tracking-widest text-muted-foreground">
              My Contribution
            </span>
            <span className="text-xs font-medium">{featuredProject.role}</span>
          </div>

          <div className="mb-5">
            <span className="mb-2 block text-[9px] uppercase tracking-widest text-muted-foreground">
              Technologies
            </span>
            <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">
              {featuredProject.stack.map((tech) => (
                <span key={tech} className="font-mono text-[10px] text-foreground/75">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <a
            href={featuredProject.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-10 items-center gap-2 border-b border-primary pb-1 text-xs font-semibold transition-colors hover:text-primary"
          >
            Explore Live Website
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function EditorialProject({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const reversed = index % 2 !== 0;

  return (
    <motion.article
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className="group grid items-center gap-4 border-b border-border/70 py-6 sm:gap-6 sm:py-8 md:grid-cols-2 md:gap-7 lg:gap-10"
    >
      <div className={`min-w-0 ${reversed ? "md:order-2" : "md:order-1"}`}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] text-muted-foreground">
            / {project.number}
          </span>
          <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
            {project.category}
          </span>
        </div>

        <h3 className="mb-2 break-words font-display text-xl font-bold leading-tight tracking-tight transition-colors group-hover:text-primary sm:text-2xl lg:text-3xl">
          {project.title}
        </h3>
        <p className="mb-2 text-xs font-medium text-foreground/80 sm:text-sm">
          {project.subtitle}
        </p>
        <p className="mb-3 max-w-xl text-xs leading-6 text-muted-foreground sm:text-sm">
          {project.desc}
        </p>

        <div className="mb-4 flex flex-wrap gap-x-2.5 gap-y-1.5">
          {project.stack.map((tech) => (
            <span key={tech} className="font-mono text-[10px] text-muted-foreground">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code`}
              className="inline-flex min-h-9 items-center gap-1.5 text-[11px] font-semibold transition-colors hover:text-primary"
            >
              <Github size={14} />
              Source Code
            </a>
          )}
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} live demo`}
            className="inline-flex min-h-9 items-center gap-1.5 text-[11px] font-semibold text-primary hover:gap-2.5"
          >
            Live Preview
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className={`relative min-w-0 ${reversed ? "md:order-1" : "md:order-2"}`}>
        <div
          aria-hidden="true"
          className="absolute -bottom-1.5 -right-1.5 h-full w-full rounded-xl border border-border/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
        />
        <ProjectImage
          image={project.image}
          title={project.title}
          accent={project.accent}
          className={`relative z-10 aspect-[16/10] w-full ${
            project.orientation === "portrait" ? "md:aspect-[5/4]" : ""
          }`}
        />
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-72 w-72 rounded-full opacity-[0.06] blur-[100px] sm:h-96 sm:w-96"
        style={{ background: "var(--neon-purple)" }}
      />

      <div className="container relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// Selected Work"
          title="Things I've"
          gradient="Built"
        />

        <div className="mb-8 mt-4 flex flex-col gap-3 sm:mb-10 sm:mt-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl font-display text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
            Turning ideas into digital experiences through thoughtful design,
            clean code and meaningful solutions.
          </p>
          <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-muted-foreground sm:shrink-0">
            <span className="h-px w-6 bg-primary" />
            2026 / Portfolio
          </span>
        </div>

        <FeaturedProject />

        <div className="mt-12 sm:mt-14 lg:mt-16">
          <div className="mb-2 flex items-end justify-between gap-3 border-b border-border/70 pb-3 sm:mb-3 sm:pb-4">
            <div>
              <span className="mb-1.5 block text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
                The Collection
              </span>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                Other Projects<span className="text-primary">.</span>
              </h3>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">
              02 — 05
            </span>
          </div>

          <div>
            {projects.map((project, index) => (
              <EditorialProject
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 border-t border-border/70 pt-7 sm:mt-14 sm:pt-9"
        >
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Sparkles size={14} className="text-primary" />
                <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  Always Creating
                </span>
              </div>
              <h3 className="max-w-xl font-display text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                Good ideas deserve
                <span className="block text-primary">great execution.</span>
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Code2 size={17} className="text-primary" />
              Building what's next.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
