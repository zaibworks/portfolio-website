
import { motion } from "framer-motion";

const technologies = [
  "REACT",
  "NODE.JS",
  "TYPESCRIPT",
  "REACT NATIVE",
  "POSTGRESQL",
  "PRISMA",
  "TAILWIND",
  "GIT",
];

export default function TechMarquee() {
  return (
    <div className="overflow-hidden bg-[#32ef88] py-3 text-[#061009]">

      <motion.div
        className="flex w-max items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...technologies, ...technologies].map((tech, index) => (
          <div
            key={index}
            className="flex shrink-0 items-center gap-8 px-4 text-[10px] font-semibold tracking-wider sm:text-xs"
          >
            <span>{tech}</span>
            <span className="text-[#061009]/50">✦</span>
          </div>
        ))}
      </motion.div>

    </div>
  );
}
