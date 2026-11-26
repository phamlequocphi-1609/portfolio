"use client";
import React, { memo } from "react";
import Image from "next/image";
import { SkillItem } from "@/types/skills";

interface SkillCardProps {
  skill: SkillItem;
}

export const SkillCard = memo(function SkillCard({ skill }: SkillCardProps) {
  return (
    <div
      title={skill.name}
      aria-label={skill.name}
      className="group relative flex items-center justify-center size-14 sm:size-16 p-2.5 sm:p-3 rounded-2xl border border-border/70 bg-surface/80 dark:bg-surface/40 backdrop-blur-md hover:border-accent/50 hover:bg-surface dark:hover:bg-surface/80 transition-all duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.2)] hover:scale-110 select-none mx-2 sm:mx-3 shrink-0 cursor-default"
    >
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src={skill.icon}
          alt={skill.name}
          width={40}
          height={40}
          className="w-full h-full object-contain rounded-md transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
    </div>
  );
});
