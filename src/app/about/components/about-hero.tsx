"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Typography } from "@/components/ui";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { GITHUB_URL, LINKED_URL, LOCATION_TEXT } from "@/constants/contact";
import { ABOUT_BIO_PARAGRAPHS } from "@/constants/about";
import {
  ABOUT_VIEWPORT_CONFIG,
  aboutAvatarVariants,
  aboutContainerVariants,
  aboutDividerVariants,
  aboutParagraphVariants,
  aboutRoleRevealVariants,
  aboutTextRevealVariants,
} from "@/constants/about-variants";

export function AboutHero() {
  return (
    <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <motion.div
          variants={aboutAvatarVariants}
          initial="hidden"
          whileInView="visible"
          viewport={ABOUT_VIEWPORT_CONFIG}
          className="lg:col-span-5 flex justify-center lg:justify-start"
        >
          <div className="group relative w-full max-w-[320px] sm:max-w-[350px] rounded-[28px] p-2.5 bg-surface/80 dark:bg-surface/40 border border-border/70 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.4)] transition-all duration-500 hover:border-accent/40 hover:shadow-accent/10">
            <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-elevated border border-border/40">
              <Image
                src="/avatar.jpg"
                alt="Pham Le Quoc Phi - Software Developer"
                fill
                priority
                quality={95}
                sizes="(max-width: 640px) 480px, 640px"
                className="object-cover scale-[1.05] origin-[50%_72%] transition-transform duration-700 ease-out group-hover:scale-[1.1]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

              <div className="absolute bottom-3.5 left-3.5 right-3.5 px-3.5 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-between text-white shadow-lg">
                <div className="flex items-center gap-1.5 text-xs font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-accent-mint ml-0.5" />
                  <Typography
                    tag="span"
                    variant="caption_12_500"
                    text={LOCATION_TEXT}
                    className="text-white/95 tracking-wide"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  <Link
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/25 hover:scale-105 active:scale-95 text-white transition-all duration-200"
                    aria-label="GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </Link>
                  <Link
                    href={LINKED_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-sky-500/30 hover:scale-105 active:scale-95 text-sky-400 transition-all duration-200"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={aboutContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={ABOUT_VIEWPORT_CONFIG}
          className="lg:col-span-7 space-y-5"
        >
          <div className="overflow-hidden pb-1">
            <motion.div variants={aboutTextRevealVariants}>
              <Typography
                tag="h1"
                variant="h2_36_700"
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-head leading-[1.15]"
                text="Pham Le Quoc Phi"
              />
            </motion.div>
          </div>

          <div className="overflow-hidden pb-1">
            <motion.div variants={aboutRoleRevealVariants}>
              <Typography
                tag="h2"
                variant="h5_20_600"
                className="text-lg sm:text-xl lg:text-2xl font-semibold !text-text-muted inline-block tracking-tight"
                text="Software Developer"
              />
            </motion.div>
          </div>
          <motion.div
            variants={aboutDividerVariants}
            className="h-px w-16 origin-left bg-border rounded-full"
          />
          <div className="space-y-4 pt-1">
            {ABOUT_BIO_PARAGRAPHS.map((paragraph, idx) => (
              <motion.div key={idx} variants={aboutParagraphVariants}>
                <Typography
                  tag="p"
                  variant="body_16_400"
                  className="text-[15px] sm:text-base text-body/90 leading-[1.75] tracking-[0.01em]"
                  text={paragraph}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
