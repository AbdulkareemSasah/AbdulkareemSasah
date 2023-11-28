import { AdvantageProps } from "@/types";
import { Card, CardHeader, CardBody } from "@nextui-org/react";

export function Advantage({ title, img, description }: AdvantageProps) {
  return (
    <Card
      className="bg-[rgba(0,0,0,0.05)] min-h-[200px] via-primary-100/50 to-transparent border-1  border-x-cyan-800 border-y-blue-800"
      shadow="md"
      radius="lg"
      isBlurred>
      <CardHeader className="pt-10">
        <h1 className="text-2xl text-primary-400 w-full text-center">
          {title}
        </h1>
      </CardHeader>
      <CardBody className="text-center text-foreground-500 ">
        {description}
      </CardBody>
    </Card>
  );
}
