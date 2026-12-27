import { FaLinkedin } from 'react-icons/fa'
import { SiGithub,SiX } from 'react-icons/si'
import {motion} from 'motion/react'

const Footer = () => {
  return (
     <footer className="flex flex-col-reverse justify-around gap-2 border-t border-[#1c3024] py-7 text-[10px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
     
          <p>© 2026 Mohammad Zaib</p>

          <div className="flex gap-4">
            <motion.a whileHover={{translateY:-2}} href="https://github.com/zaibworks" className="hover:text-[#32ef88]">{<SiGithub size={12}/>}</motion.a>
            <motion.a whileHover={{translateY:-2}} href="https://www.linkedin.com/in/m0hammadzaib" className="hover:text-[#32ef88]">{<FaLinkedin size={12}/>}</motion.a>
            <motion.a whileHover={{translateY:-2}} href="https://x.com/zaibworks" className="hover:text-[#32ef88]">{<SiX size={11}/>}</motion.a>
          </div>

          <p>built with &lt;3 and chai</p>
        </footer>
  )
}

export default Footer
