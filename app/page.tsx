import {
  Advantages,
  Hero,
  Projects,
  Services,
  Skills,
} from "@/components/0.0.1";
import { hero, global, skills, advantages, projects, services } from "@/data";

export default function Home() {
  return (
    <main>
      <Hero linkToChat={global.linkToChat} {...hero} />
      <Advantages {...advantages} />
      <Skills {...skills} />
      <Projects {...projects} />
      <Services {...services} />
    </main>
  );
}
