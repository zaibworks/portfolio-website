import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiTailwindcss,
  SiGit,
  SiPrisma,
} from "react-icons/si";
import { motion } from "motion/react";

const techIcons = [
  { Icon: SiReact, x: "12%", y: "20%", size: 54, delay: 0 },
  { Icon: SiTypescript, x: "78%", y: "18%", size: 54, delay: 3 },
  { Icon: SiJavascript, x: "85%", y: "65%", size: 54, delay: 2 },
  { Icon: SiNodedotjs, x: "18%", y: "72%", size: 54, delay: 1.5 },
  { Icon: SiPostgresql, x: "68%", y: "78%", size: 54, delay: 0.5 },
  { Icon: SiTailwindcss, x: "90%", y: "35%", size: 51, delay: 2.5 },
  { Icon: SiGit, x: "8%", y: "48%", size: 40, delay: 1.8 },
  { Icon: SiPrisma, x: "55%", y: "15%", size: 48, delay: 0.8 },
];

export default function FloatingTechBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* Ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(50,80,136,0.06),transparent_65%)]" />

      {/* Secondary glow */}
      <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#32ef88]/[0.04] blur-[90px]" />

      {/* Floating technology icons */}
      {techIcons.map(({ Icon, x, y, size, delay }, index) => (
        <motion.div
          key={index}
          className="absolute text-[#32ef88]/30"
          style={{
            left: x,
            top: y,
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: [0.30, 0.4, 0.30],
            y: [0, -15, 0,],
            rotate: [0, 10, 0,],
          }}
          transition={{
            duration: 5 + delay,
            delay,
            repeat: Infinity,
            ease: "anticipate",
          }}
        >
          <Icon size={size} />
        </motion.div>
      ))}

    </div>
  );
}
