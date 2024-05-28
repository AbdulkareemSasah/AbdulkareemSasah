import React from "react";
import Service from "./service";
import { ServicesProps } from "@/types";

export function Services({ title, services }: ServicesProps) {
  return (
    <section id="services max-w-md">
      <div className="text-3xl text-center text-foreground-700 text-extrabold py-5 px-2">
        {title}
      </div>
      <div className="grid grid-cols-1 p-5 w-fit  md:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto items-center justify-center">
        {services.map((service) => (
          <Service key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
