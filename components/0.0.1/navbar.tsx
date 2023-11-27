"use client";
import {
  Navbar as UINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  Button,
} from "@nextui-org/react";
import { User2Icon } from "lucide-react";
import { ThemeSwitcher } from ".";

export function Navbar() {
  return (
    <UINavbar isBordered isBlurred>
      <NavbarBrand>
        <p className="font-extrabold text-inherit text-xl ">عبدالكريم صعصعه</p>
      </NavbarBrand>
      {/* <NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarItem isActive>
          <Link
            color="foreground"
            href="#"
            className={"bg-primary-800/30 p-2 rounded-lg"}>
            نبذه عني
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="#" color="foreground" aria-current="page">
            المشاريع
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link color="foreground" href="#">
            التواصل
          </Link>
        </NavbarItem>
      </NavbarContent> */}
      <NavbarContent justify="end">
        <NavbarItem>
          <ThemeSwitcher />
        </NavbarItem>
        <NavbarItem>
          <Button
            as={Link}
            color="primary"
            target="_blank"
            href="https://wa.me/967772690663"
            variant="flat">
            تواصل معي
          </Button>
        </NavbarItem>
      </NavbarContent>
    </UINavbar>
  );
}
