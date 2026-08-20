import React, { useEffect, useRef, useState } from "react";
import ParticleBackground from "../components/ParticlesBackground";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import {
  SiMongodb,
  SiTailwindcss,
  SiFastapi,
  SiPython,
} from "react-icons/si";

export default function SkillsMarqueeFade() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [repeatCount, setRepeatCount] = useState(1);

  const skills = [
    { name: "FastAPI", icon: <SiFastapi size={28} /> },
    { name: "Python", icon: <SiPython size={28} /> },
    { name: "Node.js", icon: <FaNodeJs size={28} /> },
    { name: "MongoDB", icon: <SiMongodb size={28} /> },
    { name: "JavaScript", icon: <IoLogoJavascript size={28} /> },
    { name: "React", icon: <FaReact size={28} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={28} /> },
  ];

  const Glow = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[80px]",
    "-bottom-10 -right-20 w-[360px] h-[360px] opacity-20 blur-[120px]",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] opacity-20 blur-[100px]",
  ];

  /*
    Create enough copies to fill wide screens, then duplicate that full set.
    The animation moves exactly one full set (-50%), giving a seamless loop.
  */
  const repeatedSkills = Array(repeatCount).fill(skills).flat();
  const marqueeSkills = [...repeatedSkills, ...repeatedSkills];

  useEffect(() => {
    const updateRepeatCount = () => {
      const container = containerRef.current;
      const track = trackRef.current;

      if (!container || !track) return;

      // Track contains two identical sets, so divide by 2 for one set's width.
      const oneSetWidth = track.scrollWidth / 2;
      const containerWidth = container.offsetWidth;

      if (oneSetWidth <= 0) return;

      // Add one extra copy so the marquee always has enough content.
      const neededCopies = Math.max(
        1,
        Math.ceil(containerWidth / oneSetWidth) + 1
      );

      if (neededCopies !== repeatCount) {
        setRepeatCount(neededCopies);
      }
    };

    updateRepeatCount();

    const resizeObserver = new ResizeObserver(updateRepeatCount);

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, [repeatCount]);

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-black py-20"
    >
      <ParticleBackground />

      {/* Glow effects */}
      <div className="pointer-events-none absolute inset-0">
        {Glow.map((glow, index) => (
          <div
            key={index}
            className={`absolute animate-pulse rounded-full bg-linear-to-r from-[#6366f1] via-[#3b82f6] to-[#0ea5e9] ${glow}`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <h2 className="mb-6 text-center text-4xl font-bold text-cyan-400 md:text-5xl">
          My Skills
        </h2>

        <p className="mb-10 text-center text-gray-400">
          Modern Applications | Modern Technologies
        </p>

        <div
          ref={containerRef}
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <div ref={trackRef} className="animate-marquee flex w-max">
            {marqueeSkills.map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="mx-4 flex w-24 shrink-0 flex-col items-center justify-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0f172a] text-cyan-400 shadow-lg">
                  {skill.icon}
                </div>

                <span className="mt-2 text-center text-sm text-gray-400">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
          backface-visibility: hidden;
          will-change: transform;
        }
      `}</style>
    </section>
  );
}