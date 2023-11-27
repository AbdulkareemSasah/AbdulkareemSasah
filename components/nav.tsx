"use client";
import { useScroll } from "@/context";
import { navItems } from "@/data";
import React from "react";

type Props = {};

function Nav({}: Props) {
  const { visibleSection } = useScroll();
  return (
    <nav className="fixed w-full px-auto h-24 bg-transparent flex justify-start items-center">
      <ul className="flex gap-4 items-center">
        {navItems.map((item, index) => (
          <li
            key={item.id}
            className={`nav-item ${
              visibleSection === item.id
                ? "active order-first"
                : visibleSection === navItems[index - 1]?.id ||
                  (navItems[-1]?.id && "order-2")
            }`}>
            {item.title}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
