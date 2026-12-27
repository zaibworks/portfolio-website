
import React from "react";
import { motion } from "motion/react";
import { SectionHeading } from "../components/ui/SectionHeading";
import { skills } from "../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <SectionHeading number="02" title="SKILLS" />

      <p className="mb-7 text-[11px] text-zinc-500">
        what i can do, not just what i use
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.number}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: index * 0.08,
              ease: "easeOut",
            }}
            whileHover={{
              y: -5,
              transition: { duration: 0.2 },
            }}
            className="group relative min-h-[130px] overflow-hidden border border-[#263b2d] bg-[#0c1710] p-6 transition-colors duration-300 hover:border-[#32ef88]/60 hover:bg-[#101e14]"
          >
            {/* Animated top accent */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.08 + 0.2,
                ease: "easeOut",
              }}
              className="absolute left-0 top-0 h-[1px] w-full origin-left bg-gradient-to-r from-[#32ef88] via-[#32ef88]/40 to-transparent"
            />

            {/* Decorative index */}
            <div className="absolute right-4 top-3 select-none font-mono text-[35px] font-bold text-white/[0.025] transition-colors duration-300 group-hover:text-[#32ef88]/10">
              {skill.number}
            </div>

            <p className="relative z-10 mb-4 text-center text-xs text-zinc-200">
              <span className="mr-2 font-mono text-[#e9b94d] transition-colors duration-300 group-hover:text-[#32ef88]">
                {skill.number}
              </span>
              {skill.title}
            </p>

            <p className="relative z-10 mx-auto max-w-[230px] text-center text-xs leading-5 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300">
              {skill.description}
            </p>

            {/* Bottom corner indicator */}
            <div className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-transparent transition-all duration-300 group-hover:h-8 group-hover:w-8 group-hover:border-[#32ef88]/50" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
