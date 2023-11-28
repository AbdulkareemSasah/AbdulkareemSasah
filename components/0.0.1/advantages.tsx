"use client";
import { Advantage } from ".";
import { AdvantagesProps } from "@/types";
export function Advantages({ miniTitle, title, advantages }: AdvantagesProps) {
  return (
    <section
      id="advantages"
      className="w-full dark:bg-[url('/cover.png')] dark:bg-cover  light:bg-gradient-to-tr from-primary-100/60 to-foreground-100/70 ">
      <div
        className="
            w-full text-center py-8 object-cover bg-cover bg-gradient-to-br space-y-3
        ">
        <div className="text-md font-bold text-primary-500">
          - {miniTitle} -{" "}
        </div>
        <h2 className="text-4xl font-extrabold">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center gap-5  items-center  w-full p-4">
        {advantages.map((advantage) => (
          <Advantage key={advantage.title} {...advantage} />
        ))}
      </div>
    </section>
  );
}
