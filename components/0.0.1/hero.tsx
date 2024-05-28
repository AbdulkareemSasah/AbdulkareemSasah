import { HeroProps } from "@/types";
import { Button, Image, Link } from "@nextui-org/react";
type Props = {
  linkToChat: string;
} & HeroProps;
export function Hero({ title, description, img, linkToChat }: Props) {
  return (
    <section
      id="home"
      className="w-full mt-5 lg:h-screen bg-gradient-to-br from-transparent via-primary-50 to-transparent grid grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-y-10 items-center h-full px-6">
        <h1 className="text-6xl text-center lg:text-start h-fit leading-relaxed font-extrabold">
          {title}
        </h1>
        <p className="text-center lg:text-start">{description}</p>
        <div className="flex justify-center lg:justify-start w-full content-center">
          <Button as={Link} color="primary" target="_blank" href={linkToChat}>
            تواصل معي
          </Button>
        </div>
      </div>
      <div className="flex items-center h-full p-12 justify-center lg:overflow-hidden">
        <Image className="h-fit w-fit" src={img} alt={title} />
      </div>
    </section>
  );
}
