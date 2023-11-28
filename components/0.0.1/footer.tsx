import { Button, Chip } from "@nextui-org/react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  MessageCircle,
  TwitchIcon,
  TwitterIcon,
  XIcon,
} from "lucide-react";
import React from "react";
import { DiscordIcon, iconsTable } from "../icons";
import { SocialLinkProps } from "@/types";

type Props = {
  name: string;
  socialLinks: SocialLinkProps[];
};

function Footer({ name, socialLinks }: Props) {
  return (
    <footer className="w-full p-7 items-center content-center flex flex-col lg:flex-row justify-between border-t-1 border-foreground-200 space-y-6 bg-gradient-to-br from-transparent via-primary-50/50 to-transparent">
      <div className="">
        <div className="text-xl font-bold">{name}</div>
      </div>
      <div>
        {socialLinks.map((link) => (
          <Button
            key={link.href}
            isIconOnly
            variant="ghost"
            target="_blank"
            href={link.href}
            className="border-none">
            {link.icon && iconsTable[link.icon]}
          </Button>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
