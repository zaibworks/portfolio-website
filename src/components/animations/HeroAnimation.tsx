
import { useEffect, useState } from "react";

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function HeroAnimation({
  onComplete,
}: IntroAnimationProps) {
  const intro = "// hello, world. meet zaib.";

  const [typed, setTyped] = useState("");
  const [showName, setShowName] = useState(false);
  const [showTagline, setShowTagline] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let index = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const typing = setInterval(() => {
      index++;
      setTyped(intro.slice(0, index));

      if (index >= intro.length) {
        clearInterval(typing);

        timers.push(
          setTimeout(() => setShowName(true), 350)
        );

        timers.push(
          setTimeout(() => setShowTagline(true), 850)
        );

        timers.push(
          setTimeout(() => setExiting(true), 3300)
        );

        timers.push(
          setTimeout(() => onComplete(), 3800)
        );
      }
    }, 65);

    return () => {
      clearInterval(typing);
      timers.forEach(clearTimeout);
    };
  }, [onComplete]);

  return (
    <section
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#050a07] px-6 transition-all duration-700 ease-in-out ${
        exiting
          ? "pointer-events-none -translate-y-4 scale-95 opacity-0"
          : "translate-y-0 scale-100 opacity-100"
      }`}
    >
      <div className="w-full max-w-5xl text-center">

        {/* Intro typing animation */}
        <p className="mb-8 min-h-6 font-mono text-sm tracking-wide text-[#e9b94d] sm:text-lg">
          {typed}
          {!exiting && (
            <span className="ml-1 animate-pulse">_</span>
          )}
        </p>

        {/* Name reveal */}
        <h1
          className={`text-5xl font-semibold leading-[1.15] tracking-tight text-white transition-all duration-1000 ease-out sm:text-7xl md:text-8xl lg:text-9xl ${
            showName
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          MOHAMMAD <span className="text-[#e9b94d]">ZAIB</span>

        </h1>

        {/* Tagline reveal */}
        <p
          className={`mt-6 text-base font-semibold tracking-wide text-[#32ef88] transition-all duration-700 sm:text-xl ${
            showTagline
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          {"{ I BUILD THINGS FOR THE WEB }"}
        </p>

        {/* Skills */}
        <p
          className={`mt-3 text-xs tracking-widest text-zinc-500 transition-opacity duration-700 sm:text-sm ${
            showTagline ? "opacity-100" : "opacity-0"
          }`}
        >
          FRONTEND · BACKEND · ANDROID
        </p>

      </div>
    </section>
  );
}
