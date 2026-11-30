
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Code2,
  ShieldCheck,
  Cpu,
  Fingerprint,
} from "lucide-react";
import { useRef } from "react";


const technologies = ["REACT", "NODE.JS", "MONGODB", "Expressjs"];

export function DeveloperID() {
  const cardRef = useRef<HTMLDivElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 20 });

  const glareX = useTransform(springY, [-15, 15], ["100%", "0%"]);
  const glareY = useTransform(springX, [-15, 15], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    rotateY.set((x - 0.5) * 16);
    rotateX.set((0.5 - y) * 16);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="relative mt-10 flex items-center justify-center
      w-full min-h-[600px] perspective-[1200px]">

      {/* Background glow */}
      <div className="absolute w-[350px] h-[350px]
        rounded-full blur-[120px] opacity-20"
        style={{ background: "var(--neon-blue)" }}
      />

      {/* Floating React badge */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-[13%] left-[4%] md:left-[5%]
          z-20 glass-strong rounded-2xl p-3 shadow-xl"
      >
        <Code2 className="w-6 h-6 text-cyan-400" />
      </motion.div>

      {/* Floating GitHub */}
      <motion.a
        href="https://github.com/girmajirahul"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub profile"
        animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-[28%] right-[1%] md:right-[4%]
          z-20 glass-strong rounded-2xl p-3 shadow-xl
          hover:text-cyan-400 transition-colors"
      >
        <Github className="w-6 h-6" />
      </motion.a>

      {/* Floating LinkedIn */}
      <motion.a
        href="https://www.linkedin.com/in/rahul-girmaji"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn profile"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity }}
        className="absolute bottom-[22%] left-[1%] md:left-[3%]
          z-20 glass-strong rounded-2xl p-3 shadow-xl
          hover:text-blue-400 transition-colors"
      >
        <Linkedin className="w-6 h-6" />
      </motion.a>

      {/* Floating AWS */}
      {/* <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-[15%] right-[3%] md:right-[5%]
          z-20 glass-strong rounded-2xl px-4 py-3 shadow-xl"
      >
        <span className="text-sm font-bold tracking-wider
          text-orange-400">AWS</span>
      </motion.div> */}

      {/* ID Card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 50, rotateY: -15 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 w-[290px] sm:w-[330px]
          select-none"
      >

        {/* Lanyard / strap */}
        <div className="absolute -top-28 left-1/2 -translate-x-1/2
          w-14 h-32 rounded-b-2xl border-x-[7px]
          border-[#64748b] bg-gradient-to-r
          from-[#263449] via-[#64748b] to-[#263449]
          shadow-lg"
        />

        {/* Metal clip */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2
          z-30 w-12 h-10 rounded-lg
          bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600
          border border-white/50 shadow-xl"
        >
          <div className="absolute top-2 left-1/2 -translate-x-1/2
            w-5 h-3 rounded-full border-2 border-gray-600" />
          <div className="absolute bottom-1 left-1/2
            -translate-x-1/2 w-7 h-1 rounded-full bg-gray-700" />
        </div>

        {/* Card casing shadow */}
        <div className="absolute inset-0 translate-x-2 translate-y-3
          rounded-[26px] bg-black/40 blur-md" />

        {/* Main physical card */}
        <div
          ref={undefined}
          className="relative overflow-hidden rounded-[24px]
          border-[3px] border-[#aab4c3]/70
          bg-gradient-to-br from-[#1d2a40] via-[#0c172b]
          to-[#07101e] shadow-[0_25px_60px_rgba(0,0,0,0.65)]
          ring-1 ring-white/20"
        >

          {/* Holographic shine */}
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none
              opacity-20"
            style={{
              background: `linear-gradient(
                115deg,
                transparent 20%,
                rgba(255,255,255,0.5) 45%,
                rgba(34,211,238,0.3) 50%,
                transparent 75%
              )`,
              backgroundPositionX: glareX,
              backgroundPositionY: glareY,
            }}
          />

          {/* Top section */}
          <div className="relative px-5 pt-5 pb-4
            bg-gradient-to-r from-[#172c49] to-[#101b30]
            border-b border-cyan-300/20">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg
                  bg-cyan-400/10 border border-cyan-300/30
                  flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-cyan-300" />
                </div>

                <div>
                  <p className="text-white font-bold text-sm
                    tracking-[0.16em]">RG TECH</p>
                  <p className="text-[8px] text-cyan-300/70
                    tracking-[0.22em]">DEVELOPER IDENTITY</p>
                </div>
              </div>

              <ShieldCheck className="w-6 h-6 text-cyan-300/80" />
            </div>
          </div>

          {/* Photo and identity */}
          <div className="px-5 pt-5">
            <div className="relative mx-auto w-[142px] h-[155px]
              rounded-xl overflow-hidden border-[3px]
              border-[#b7c9dc] shadow-[0_5px_20px_rgba(0,0,0,0.5)]">

              <img
                src="/profile.png"
                alt="Rahul Girmaji"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-0 inset-x-0 h-8
                bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="text-center mt-4">
              <h2 className="text-[22px] font-extrabold
                tracking-wide text-white uppercase">
                Rahul Girmaji
              </h2>

              <p className="text-cyan-300 text-[11px]
                font-semibold tracking-[0.2em] mt-1">
                FULL STACK DEVELOPER
              </p>
            </div>
          </div>

          {/* Identity details */}
          <div className="px-5 mt-5 space-y-3">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
              <span className="text-[11px] text-slate-200
                break-all">
                rahulgirmaji2505@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-cyan-300 shrink-0" />
              <span className="text-[11px] text-slate-200">
                Pune, Maharashtra, India
              </span>
            </div>
          </div>

          {/* Technology strip */}
          <div className="mt-5 px-4 py-3
            bg-black/25 border-y border-white/10">
            <div className="flex justify-center flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-[8px] font-bold tracking-wider
                    px-2 py-1 rounded border border-cyan-300/20
                    text-cyan-200 bg-cyan-400/5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom identity strip */}
          <div className="px-5 py-4 flex items-center
            justify-between bg-[#080f1d]">
            <div>
              <p className="text-[8px] text-slate-500
                tracking-[0.2em]">IDENTITY NUMBER</p>
              <p className="text-[11px] text-white
                font-mono tracking-widest mt-1">
                RG-2026-001
              </p>
            </div>

            <Fingerprint className="w-9 h-9
              text-cyan-400/60" />

            <div className="text-right">
              <p className="text-[8px] text-slate-500
                tracking-wider">STATUS</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full
                  bg-emerald-400" />
                <span className="text-[9px] text-emerald-400
                  font-bold">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom badge reflection */}
        <div className="absolute -bottom-4 left-[15%] right-[15%]
          h-5 rounded-full blur-xl opacity-30
          bg-cyan-400" />
      </motion.div>
    </div>
  );
}
