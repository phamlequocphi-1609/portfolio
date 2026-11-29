"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Typography } from "@/components/ui";
import { WORK_EXPERIENCES } from "@/constants/about";
import {
  ABOUT_VIEWPORT_CONFIG,
  aboutExperienceCardVariants,
  aboutSectionHeaderVariants,
} from "@/constants/about-variants";

export function AboutExperience() {
  return (
    <section className="py-14 sm:py-20 border-t border-border/60">
      <motion.div
        variants={aboutSectionHeaderVariants}
        initial="hidden"
        whileInView="visible"
        viewport={ABOUT_VIEWPORT_CONFIG}
        className="mb-12 sm:mb-16 flex flex-col items-center text-center space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface/90 border border-border/70 shadow-xs">
          <Briefcase className="w-3.5 h-3.5 text-accent" />
          <Typography
            tag="span"
            variant="caption_12_500"
            text="Career Journey"
            className="text-text-muted uppercase tracking-widest"
          />
        </div>

        <Typography
          tag="h2"
          variant="h2_36_700"
          text="Work Experience"
          className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-head"
        />

        <div className="h-1 w-12 rounded-full bg-gradient-to-r from-accent to-accent-mint/70" />
      </motion.div>

      <div className="relative max-w-4xl mx-auto pl-7 sm:pl-10 border-l border-border/70 space-y-7">
        {WORK_EXPERIENCES.map((exp) => (
          <motion.div
            key={exp.id}
            variants={aboutExperienceCardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={ABOUT_VIEWPORT_CONFIG}
            className="relative group"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[35px] sm:-left-[47px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-main border border-border shadow-xs transition-colors duration-300 group-hover:border-accent/60"
            >
              {exp.isCurrent ? (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-mint opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-mint" />
                </>
              ) : (
                <span className="h-2 w-2 rounded-full bg-accent/70 transition-transform duration-300 group-hover:scale-125" />
              )}
            </span>

            <div className="rounded-2xl bg-surface border border-border p-5 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-border-glow hover:shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-xl border border-border/70 bg-elevated shadow-sm ring-1 ring-black/5 dark:ring-white/10">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      fill
                      sizes="56px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="space-y-0.5">
                    <Typography
                      tag="h3"
                      variant="h5_20_600"
                      text={exp.company}
                      className="text-lg sm:text-xl font-bold text-head tracking-tight"
                    />
                    <Typography
                      tag="p"
                      variant="body_14_600"
                      text={exp.role}
                      className="text-accent font-semibold"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-elevated/90 border border-border/60">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    <Typography
                      tag="span"
                      variant="caption_12_500"
                      text={exp.period}
                      className="text-head"
                    />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-1">
                    <MapPin className="w-3.5 h-3.5 text-text-muted" />
                    <Typography
                      tag="span"
                      variant="caption_12_400"
                      text={exp.location}
                      className="text-text-muted"
                    />
                  </div>
                </div>
              </div>
              <Typography
                tag="p"
                variant="body_14_400"
                text={exp.description}
                className="text-body/90 leading-relaxed mt-4 pt-4 border-t border-border/50"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
