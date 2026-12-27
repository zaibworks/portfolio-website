
import React from "react";
import { motion } from "motion/react";
import { technologies } from "../data/technologies";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ArrowUpRight } from "lucide-react";

const Technologies = () => {
  return (
    <section id="tech" className="scroll-mt-20 py-16">
      <SectionHeading number="03" title="TECHNOLOGIES" />

      <div className="mb-8 flex items-center justify-between">
        <p className="text-[11px] text-zinc-500">
          tools of the trade
        </p>

        <span className="font-mono text-[9px] tracking-wider text-[#32ef88]/60">
          STACK.INIT()
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {technologies.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              ease: "easeOut",
            }}
            className="group relative overflow-hidden border border-[#263b2d] bg-[#0b140e] p-5 transition-colors duration-300 hover:border-[#32ef88]/40"
          >
            {/* Background grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(#32ef88 1px, transparent 1px), linear-gradient(90deg, #32ef88 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* Category header */}
            <div className="relative z-10 mb-5 flex items-center justify-between border-b border-white/[0.07] pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-[#e9b94d]">
                  /0{index + 1}
                </span>

                <h3 className="text-xs font-medium tracking-wide text-zinc-200">
                  {group.category}
                </h3>
              </div>

              <ArrowUpRight
                size={14}
                className="text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#32ef88]"
              />
            </div>

            {/* Technology chips */}
            <div className="relative z-10 flex flex-wrap gap-2">
              {group.items.map((item, itemIndex) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.1 + itemIndex * 0.04,
                  }}
                  whileHover={{ y: -3 }}
                  className="cursor-default border border-white/[0.07] bg-[#101c13] px-3 py-2 text-[11px] text-zinc-400 transition-colors duration-200 hover:border-[#32ef88]/40 hover:bg-[#32ef88]/[0.06] hover:text-[#32ef88]"
                >
                  {item}
                </motion.div>
              ))}
            </div>

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#32ef88]/60 transition-all duration-500 group-hover:w-full" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
