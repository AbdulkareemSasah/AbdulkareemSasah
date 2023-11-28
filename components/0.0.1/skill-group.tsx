"use client";
import React from "react";
import { Skill } from ".";
import { SkillGroupProps } from "@/types";

export function SkillGroup({ title, skills }: SkillGroupProps) {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] bg-gradient-to-br from-transparent via-primary-50 to-transparent border-1 border-primary-50  drop-shadow-lg p-5 rounded-lg  ">
      <div>
        <div className="text-2xl font-extrabold text-center border-b-1 border-foreground-400 py-2 my-3">
          {title}
        </div>
      </div>
      {skills.map((s) => (
        <Skill key={s.label} {...s} />
      ))}
    </div>
  );
}

export default SkillGroup;
