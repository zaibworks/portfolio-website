
import React from "react";
import { motion } from "motion/react";
import { projects } from "../data/projects";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ExternalLink} from "lucide-react";
import { SiGithub } from "react-icons/si";

const Projects = () => {

  const redirectTo = (url:string) => {
  window.open(`${url}`);
};

  return (
    <section id="work" className="scroll-mt-20 py-20">
      <SectionHeading number="04" title="SELECTED WORK" />

      <div className="space-y-20 lg:space-y-28">
        {projects.map((project, index) => {
          const reverse = index % 2 !== 0;

          return (
            <div
              key={project.number}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                reverse ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Project Preview */}
              <motion.div
               onClick={()=>redirectTo(project.links.demo)}
                initial={{
                  opacity: 0,
                  x: reverse ? 25 : -25,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className="cursor-pointer group relative overflow-hidden border border-[#263b2d] bg-[#0c1710] transition-colors duration-500 hover:border-[#32ef88]/40"
              >
                {project.type === "web" ? (
                  <div className="relative aspect-[6.5/3] overflow-hidden">
                    <img
                      src={project.snippet}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a07]/30 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-20" />
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-4 p-6 sm:p-10">
                    {[1, 2, 3].map((screen, i) => (
                      <div
                        key={screen}
                        className={`flex h-48 items-center justify-center border border-[#263b2d] bg-[#101c13] text-[10px] text-zinc-600 transition-colors duration-300 group-hover:border-[#32ef88]/20 sm:h-64 ${
                          i === 1
                            ? "w-[28%] rounded-2xl border-2 border-[#32ef88]/60"
                            : "w-[25%]"
                        }`}
                      >
                        [ {screen} ]
                      </div>
                    ))}
                  </div>
                )}

                {/* Preview corner indicator */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#32ef88] transition-all duration-700 group-hover:w-full" />
              </motion.div>

              {/* Project Details */}
              <motion.div
                initial={{
                  opacity: 0,
                  x: reverse ? -20 : 20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.12,
                  ease: "easeOut",
                }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#32ef88]">
                    {project.number}
                  </span>
                  <span className="h-px w-8 bg-[#263b2d]" />
                  <span className="text-[10px] uppercase tracking-widest text-zinc-600">
                    {project.type === "web" ? "Web Application" : "Mobile Application"}
                  </span>
                </div>

                <h3 className="mb-4 text-2xl font-medium tracking-tight text-white transition-colors duration-300 hover:text-[#32ef88] sm:text-3xl">
                  {project.title}
                </h3>

                <p className="max-w-md text-sm leading-7 text-zinc-400">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#263b2d] bg-[#0c1710] px-2.5 py-1.5 text-[10px] text-zinc-400 transition-colors duration-200 hover:border-[#32ef88]/40 hover:text-[#32ef88]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-7 flex flex-wrap gap-6 text-xs text-zinc-300">
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-2 transition-colors hover:text-[#32ef88]"
                  >
                    <span>[ live demo ]</span>
                    <ExternalLink
                      size={13}
                      className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>

                  <a
                    href={project.links.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-2 transition-colors hover:text-[#32ef88]"
                  >
                    <span>[ source ]</span>
                    <SiGithub size={13} />
                  </a>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
