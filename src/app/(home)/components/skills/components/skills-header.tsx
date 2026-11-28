"use client";
import { motion } from "framer-motion";
import { Typography } from "@/components/ui";
import {
  titleContainerVariants,
  titleWorldVariants,
} from "@/constants/capabilities-variants";
import { SKILLS_TITLE_WORDS, SKILLS_SUBTITLE } from "@/constants/skills";

const MotionTypography = motion.create(Typography);

export function SkillsHeader() {
  return (
    <div className="relative z-10 mb-10 sm:mb-14 text-center px-4">
      <MotionTypography
        tag="h2"
        variant="h2_36_700"
        variants={titleContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: false,
          amount: 0.3,
        }}
        className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tighter text-center"
      >
        {SKILLS_TITLE_WORDS.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            variants={titleWorldVariants}
            className="inline-block mr-[0.28em] last:mr-0"
          >
            <Typography
              tag="span"
              variant="h2_36_700"
              text={word}
              className="font-black text-slate-950 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)] dark:text-white dark:drop-shadow-[0_0_32px_rgba(59,130,246,0.6)] inline-block"
            />
          </motion.span>
        ))}
      </MotionTypography>
      <MotionTypography
        tag="p"
        variant="body_16_400"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="text-center max-w-xl mx-auto mt-3 text-muted-foreground"
        text={SKILLS_SUBTITLE}
      />
    </div>
  );
}
