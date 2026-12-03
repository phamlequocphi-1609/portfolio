"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { Typography } from "@/components/ui";
import { EDUCATION_ITEMS } from "@/constants/about";
import {
  ABOUT_VIEWPORT_CONFIG,
  aboutExperienceCardVariants,
  aboutSectionHeaderVariants,
} from "@/constants/about-variants";

export function AboutEducation() {
  return (
    <section className="py-14 sm:py-20 border-t border-border/60">
      <motion.div
        variants={aboutSectionHeaderVariants}
        initial="hidden"
        whileInView="visible"
        viewport={ABOUT_VIEWPORT_CONFIG}
        className="mb-12 sm:mb-16 flex flex-col items-center text-center space-y-3"
      >
        <Typography
          tag="h2"
          variant="h2_36_700"
          text="Education"
          className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-head"
        />

        <div className="h-1 w-12 rounded-full bg-border" />
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-6">
        {EDUCATION_ITEMS.map((edu) => (
          <motion.div
            key={edu.id}
            variants={aboutExperienceCardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={ABOUT_VIEWPORT_CONFIG}
            className="group"
          >
            <div className="rounded-2xl bg-surface border border-border p-5 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-border-glow hover:shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-elevated shadow-sm">
                    <Image
                      src={edu.logo}
                      alt={edu.school}
                      fill
                      sizes="56px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="space-y-0.5">
                    <Typography
                      tag="h3"
                      variant="h5_20_600"
                      text={edu.school}
                      className="text-lg sm:text-xl font-bold text-head tracking-tight"
                    />
                    <Typography
                      tag="p"
                      variant="body_14_600"
                      text={edu.degree}
                      className="text-accent font-semibold"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-elevated border border-border">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    <Typography
                      tag="span"
                      variant="caption_12_500"
                      text={edu.period}
                      className="text-head"
                    />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-1">
                    <MapPin className="w-3.5 h-3.5 text-text-muted" />
                    <Typography
                      tag="span"
                      variant="caption_12_400"
                      text={edu.location}
                      className="text-text-muted"
                    />
                  </div>
                </div>
              </div>

              <Typography
                tag="p"
                variant="body_14_400"
                text={edu.description}
                className="text-body/90 leading-relaxed mt-4 pt-4 border-t border-border/60"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
