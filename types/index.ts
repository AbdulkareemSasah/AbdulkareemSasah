import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
    size?: number;
};
export type SkillProps = {
    label: string
    icon?: string
    value: number
}

export type SkillGroupProps = {
    title: string,
    skills: SkillProps[]
}

export type SkillsProps = {
    title: string
    skillGroups: SkillGroupProps[]
}

export type ServiceProps = {
    title: string
    img?: string
    description: string
}

export type ServicesProps = {
    title: string,
    services: ServiceProps[]
}
export type AdvantageProps = {
    title: string
    img?: string
    description: string
}

export type AdvantagesProps = {
    miniTitle?: string,
    title: string,
    advantages: AdvantageProps[]
}

export type ProjectProps = {
    name: string
    href?: string
    githubRepo?: string
    demoLink?: string
    images: string[]
    description?: string
    tags: string[]
}

export type ProjectsProps = {
    title: string,
    projects: ProjectProps[]
}

export type NavItemProps = {
    label: string
    href: string
}
export type SocialLinkProps = {
    icon?: string
    href: string
}
export type HeroProps = {
    title: string
    description: string
    img: string
}