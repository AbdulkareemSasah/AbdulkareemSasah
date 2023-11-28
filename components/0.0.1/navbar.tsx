"use client";
import {
  Navbar as UINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  Button,
} from "@nextui-org/react";
import { ThemeSwitcher } from ".";
import { NavItemProps } from "@/types";
import { useScroll } from "@/context";
type Props = {
  name: string;
  navItems: NavItemProps[];
  linkToChat: string;
};
export function Navbar({ name, navItems, linkToChat }: Props) {
  const { visibleSection } = useScroll();
  return (
    <UINavbar isBordered isBlurred>
      <NavbarBrand>
        <p className="font-extrabold text-inherit text-xl ">{name}</p>
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {navItems.map((navItem) => (
          <NavbarItem
            isActive={visibleSection === navItem.href}
            key={navItem.label}>
            <Link
              color={visibleSection === navItem.href ? "primary" : "foreground"}
              href={navItem.href}
              className={
                visibleSection === navItem.href
                  ? "bg-primary-800/30 p-2 rounded-lg"
                  : ""
              }>
              {navItem.label}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem>
          <ThemeSwitcher />
        </NavbarItem>
        <NavbarItem>
          <Button
            as={Link}
            color="primary"
            target="_blank"
            href={linkToChat}
            variant="flat">
            تواصل معي
          </Button>
        </NavbarItem>
      </NavbarContent>
    </UINavbar>
  );
}
