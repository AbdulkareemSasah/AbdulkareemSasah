"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

interface ScrollContextProps {
  visibleSection: string;
}

const ScrollContext = createContext<ScrollContextProps>({ visibleSection: "" });

export function useScroll() {
  return useContext(ScrollContext);
}

export function ScrollProvider({ children }: React.PropsWithChildren<{}>) {
  const [visibleSection, setVisibleSection] = useState<string>("");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ visibleSection }}>
      {children}
    </ScrollContext.Provider>
  );
}
