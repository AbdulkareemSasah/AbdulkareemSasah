import { ProjectProps } from "@/types";
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Chip,
  Image,
  Link,
} from "@nextui-org/react";

export function Project({
  name,
  href,
  githubRepo,
  demoLink,
  description,
  tags,
  images,
}: ProjectProps) {
  return (
    <Card className="max-w-[350px] max-h-80 rounded-lg">
      <CardHeader className="absolute top-0 z-20 bg-gradient-to-br from-primary-100/80 to-primary-100/50">
        <Link href={href} className="text-xl text-center w-full font-bold ">
          {name}
        </Link>
        <p>{description}</p>
      </CardHeader>
      <CardBody className="p-0 h-fit m-0 overflow-hidden">
        <Image
          height={"200px"}
          className="object-cover overflow-hidden"
          alt="project"
          src={images[0]}
        />
      </CardBody>
      <CardFooter className="flex flex-wrap gap-2 absolute bottom-0 p-6  z-20 bg-black/20 shadow-medium">
        {tags.map((tag) => (
          <Chip color="primary" key={tag} variant="flat" radius="sm" size="sm">
            #{tag}
          </Chip>
        ))}
      </CardFooter>
    </Card>
  );
}
