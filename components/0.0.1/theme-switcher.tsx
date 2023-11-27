"use client";
import { Button } from "@nextui-org/react";
import { MoonIcon, SunIcon } from "lucide-react";
import React, { useState } from "react";

type Props = {};

export function ThemeSwitcher({}: Props) {
  const [theme, setTheme] = useState("dark");
  const switchTheme = () => {
    if (document.documentElement.classList.contains("dark")) {
      console.log(1);
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      setTheme("light");
    }
  };
  return (
    <Button
      isIconOnly
      color="default"
      variant="ghost"
      className="rounded-full border-none"
      onClick={() => switchTheme()}>
      {theme === "dark" ? (
        <MoonIcon className="transition-opacity duration-300" />
      ) : (
        <SunIcon className="transition-opacity duration-300" />
      )}
    </Button>
  );
}
