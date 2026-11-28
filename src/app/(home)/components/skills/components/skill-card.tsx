"use client";
import React, { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { SkillItem } from "@/types/skills";

interface SkillCardProps {
  skill: SkillItem;
}

export const SkillCard = memo(function SkillCard({ skill }: SkillCardProps) {
  return (
    <Link
      href={skill.url}
      target="_blank"
      rel="noopener noreferrer"
      title={skill.name}
      aria-label={skill.name}
      className="group relative flex items-center justify-center size-16 sm:size-[72px] p-3 sm:p-3.5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-zinc-900/70 backdrop-blur-md ring-1 ring-inset ring-black/[0.03] dark:ring-white/[0.05] hover:border-accent/50 dark:hover:border-accent/50 hover:bg-white dark:hover:bg-zinc-900/90 transition-all duration-300 shadow-[0_2px_8px_rgba(15,23,42,0.06),0_8px_20px_-6px_rgba(15,23,42,0.08)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.45)] hover:shadow-[0_12px_28px_-6px_rgba(59,130,246,0.22)] dark:hover:shadow-[0_12px_28px_-6px_rgba(59,130,246,0.3)] hover:-translate-y-1 select-none mx-2 sm:mx-2.5 shrink-0 cursor-pointer"
    >
      <div className="absolute inset-x-2 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src={skill.icon}
          alt={skill.name}
          width={40}
          height={40}
          className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>
    </Link>
  );
});
