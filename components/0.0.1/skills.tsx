"use client";
import SkillGroup from "./skill-group";
import { SkillsProps } from "@/types";

export function Skills({ title, skillGroups }: SkillsProps) {
  return (
    <section id="skills" className="">
      <div className="text-4xl font-extrabold  w-full text-center  text-extrabold py-5 px-2 text-gradient">
        {title}
      </div>
      <div className="grid grid-cols-1 p-5 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((s) => (
          <SkillGroup key={s.title} {...s} />
        ))}
      </div>
    </section>
  );
}
