"use client";
import React, { useState } from "react";

type Props = {};

export default function ThemeSwitcher({}: Props) {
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
    <button
      type="button"
      className="text-tremor-background-emphasis dark:text-dark-tremor-content-strong"
      onClick={() => switchTheme()}>
      {theme}
    </button>
  );
}
