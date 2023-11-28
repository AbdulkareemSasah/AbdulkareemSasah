"use client";
import { SkillProps } from "@/types";
import { Chip, Slider } from "@nextui-org/react";

export function Skill({ label, icon, value }: SkillProps) {
  return (
    <div dir="ltr">
      <Slider
        label={label}
        classNames={{
          mark: "hidden",
          thumb: "hidden",
          trackWrapper: "w-full",
          track: "h-6",

          label: " text-lg font-bold",
          value: "hidden",
        }}
        disableThumbScale={true}
        draggable={false}
        contentEditable={false}
        disableAnimation={false}
        startContent={
          value < 70 && (
            <Chip color="success" variant="flat" size="sm">
              Learning...
            </Chip>
          )
        }
        endContent={
          <div className="text-lg font-bold text-primary-400">{value}% </div>
        }
        step={0.5}
        maxValue={100}
        minValue={0}
        defaultValue={value}
        className="w-full"
      />
    </div>
  );
}
