import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import myPfp from '../assets/images/myPfp.png'
import {titles} from '../data/title'
import {motion} from 'motion/react'
import {Typewriter} from 'react-simple-typewriter'
import FloatingTechBackground from '../components/animations/FloadtingTechBackground'



const Hero = () => {
  return (
   <section
             id="home"
             className="grid relative items-center gap-12 pb-20 pt-12 md:grid-cols-2 md:gap-16 md:pb-24 md:pt-16"
           >
            {/* <FloatingTechBackground/> */}
             <div>
               <p className="mb-5 text-xs text-[#e9b94d]">
                 // hello, world. i am
               </p>
   
               <h1 className="text-5xl font-medium leading-[1.1] tracking-tighter text-white sm:text-6xl lg:text-7xl">
                 MOHAMMAD <span className='text-[#e9b94d]'> ZAIB </span>
               </h1>
   
               <p className="mt-3 text-sm font-medium text-[#32ef88] sm:text-base">
                <Typewriter
        words={titles}
        loop={true}
        cursor
        cursorStyle="|"
        typeSpeed={70}
        deleteSpeed={40}
        delaySpeed={1500}
      />
               </p>
   
               <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">
                 Precision in design. Clarity in code. Purpose in every detail
               </p>
   
               <div className="mt-7 flex flex-wrap gap-3">
                 <a
                   href="#work"
                   className="inline-flex items-center gap-2 bg-[#32ef88] px-6 py-3 text-xs font-medium text-[#061009] transition hover:bg-[#23d976]"
                 >
                   VIEW WORK <ArrowUpRight size={15} />
                 </a>
   
                 <a
                   href="/resume.pdf"
                   target="_blank"
                   rel="noreferrer"
                    download="Mohammad-Zaib-Resume.pdf"
                   className="border border-[#32ef88] px-6 py-3 text-xs text-[#32ef88] transition hover:bg-[#32ef88] hover:text-black"
                 >
                   RESUME.PDF
                 </a>
               </div>
             </div>
   
             <div className="mx-auto w-full max-w-[390px]">
               <motion.div 
                animate={{
    x: [0, -3, 3, -2, 0],
    opacity: [1, 0.7, 1, 0.85, 1],
  }}
   transition={{
    duration: 0.1,
    repeat: Infinity,
    repeatDelay: 4,
  }}
               className="cursor-pointer relative border border-[#263b2d] bg-[#0d1911]">
                 {/* Decorative corners */}
                 <span className="absolute -left-1 -top-1 h-3 w-3 border-l-2 border-t-2 border-[#32ef88]" />
                 <span className="absolute -right-1 -top-1 h-3 w-3 border-r-2 border-t-2 border-[#32ef88]" />
                 <span className="absolute -bottom-1 -left-1 h-2 w-3 border-b-2 border-l-2 border-[#32ef88]" />
                 <span className="absolute -bottom-1 -right-1 h-3 w-3 border-b-2 border-r-2 border-[#32ef88]" />
   
                 <div className="flex items-center justify-center text-xs text-zinc-600">
                   <img src={myPfp} alt="profile photo" />
                 </div>
               </motion.div>
   
               <motion.p
  animate={{ opacity: [0.65, 1, 0.65] }}
  transition={{
    duration: 2.5,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="mt-3 flex items-center gap-2 text-[11px] text-[#32ef88]"
>
  <motion.span
    animate={{
      opacity: [1, 0.3, 1],
      scale: [1, 0.8, 1],
      boxShadow: [
        "0 0 0px rgba(50,239,136,0)",
        "0 0 10px rgba(50,239,136,0.9)",
        "0 0 0px rgba(50,239,136,0)",
      ],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="h-2 w-2 rounded-full bg-[#32ef88]"
  />

  available for opportunities
</motion.p>
             </div>
           </section>
  )
}

export default Hero
