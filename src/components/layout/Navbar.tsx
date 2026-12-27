
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { Menu, X } from "lucide-react";
import favicon from "../../assets/icons/favicon.svg";

const navigation = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "tech", href: "#tech" },
  { label: "work", href: "#work" },
  { label: "contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest >= 30);
  });

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <motion.header
      className={`sticky top-3 z-[1000] mx-auto transition-all duration-500 ease-in-out ${
        isScrolled
          ? "w-[calc(100%-2rem)] max-w-[750px] border border-white/10 bg-[#050a07]/85 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl md:w-[calc(100%-4rem)]"
          : "w-full max-w-[1440px] border border-transparent bg-[#050a07]/10 px-6 md:px-12 lg:px-20"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? "max-w-[720px] py-2.5 md:px-9"
            : "max-w-[1440px] py-4 md:px-12 lg:px-20"
        }`}
      >
        {/* Logo */}
        <a href="#" onClick={closeMenu}>
          <img
            className={`transition-all duration-300 ${
              isScrolled ? "h-14 w-14" : "h-16 w-16"
            }`}
            src={favicon}
            alt="logo"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 text-[11px] text-zinc-400 md:flex lg:gap-7">
          {navigation.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-[#32ef88]"
            >
              [{String(index + 1).padStart(2, "0")}] {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div className="relative md:hidden">
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#32ef88]/40 hover:text-[#32ef88]"
          >
            {isMenuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>

          {/* Mobile Dropdown */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute right-0 top-14 w-52 overflow-hidden  border border-white/10 bg-[#090f0b]/95 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
              >
                {navigation.map((item, index) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-xs text-zinc-400 transition-all hover:bg-[#32ef88]/[0.07] hover:text-[#32ef88]"
                  >
                    <span className="font-mono text-[10px] text-[#32ef88]/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
