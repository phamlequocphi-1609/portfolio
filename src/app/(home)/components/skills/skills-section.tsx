"use client";
import Marquee from "react-fast-marquee";
import { SKILLS_ROW_1, SKILLS_ROW_2 } from "@/constants/skills";
import { SkillCard, SkillsHeader } from "./components";

export const SkillsSection = () => {
  return (
    <section className="relative py-16 sm:py-24 border-t border-border/60 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-border-glow)_1px,transparent_1px)] [background-size:28px_28px] opacity-20 dark:opacity-10 pointer-events-none" />
      <SkillsHeader />
      <div className="relative z-10 flex flex-col gap-3 sm:gap-4 max-w-7xl mx-auto w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee
          direction="left"
          speed={36}
          pauseOnHover={true}
          autoFill={true}
          gradient={false}
          className="py-2.5"
        >
          {SKILLS_ROW_1.map((skill) => (
            <SkillCard key={`row1-${skill.id}`} skill={skill} />
          ))}
        </Marquee>

        <Marquee
          direction="right"
          speed={32}
          pauseOnHover={true}
          autoFill={true}
          gradient={false}
          className="py-2.5"
        >
          {SKILLS_ROW_2.map((skill) => (
            <SkillCard key={`row2-${skill.id}`} skill={skill} />
          ))}
        </Marquee>
      </div>
    </section>
  );
};
