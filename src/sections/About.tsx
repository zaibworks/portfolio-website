
import React from "react";
import { motion } from "motion/react";
import { SectionHeading } from "../components/ui/SectionHeading";
import { InfoCard } from "../components/ui/InfoCard";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 py-20">
      <SectionHeading number="01" title="ABOUT" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-3 lg:grid-cols-[1.7fr_1fr]"
      >
        {/* About description */}
        <motion.div
          variants={fadeUp}
          whileHover={{ borderColor: "rgba(50,239,136,0.3)" }}
          transition={{ duration: 0.3 }}
          className="group relative flex min-h-[160px] items-center overflow-hidden border border-[#263b2d] bg-[#0c1710] p-7 sm:p-10"
        >
          {/* Ambient glow */}
          <motion.div
            animate={{
              opacity: [0.04, 0.1, 0.04],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#32ef88] blur-[100px]"
          />

          {/* Small decorative indicator */}
          <div className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-[#32ef88] transition-transform duration-500 group-hover:scale-y-100" />

          <p className="relative z-10 mx-auto max-w-md text-center text-sm leading-7 text-zinc-300">
            I'm someone who likes understanding how things work, not just
            using them. I enjoy building things from scratch, experimenting
            with technologies, and turning random ideas into something useful.
            I prefer learning by doing, making mistakes, and figuring things
            out along the way.
          </p>
        </motion.div>

        {/* Info cards */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "EDUCATION", value: "BCA (pursuing)" },
            { label: "BASED IN", value: "India" },
            { label: "FOCUS", value: "Web + Android" },
            { label: "STATUS", value: "Open to work", highlight: true },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              whileHover={{
                y: -4,
                borderColor: "rgba(50,239,136,0.4)",
                transition: { duration: 0.2 },
              }}
            >
              <InfoCard
                label={item.label}
                value={item.value}
                highlight={item.highlight}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
