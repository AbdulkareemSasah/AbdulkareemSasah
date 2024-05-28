import { ServiceProps } from "@/types";
import { Card, CardBody, CardHeader, Image } from "@nextui-org/react";
import React from "react";

function Service({ title, description, img }: ServiceProps) {
  return (
    <Card className="max-w-sm py-2 px-1">
      <CardHeader>{img ? <Image src={img} alt={title} /> : ""}</CardHeader>
      <CardBody className="flex flex-col justify-center items-center p-3 gap-y-3">
        <div className="text-2xl font-extrabold text-center text-primary">
          {title}
        </div>
        <div className="text-center">{description}</div>
      </CardBody>
    </Card>
  );
}

export default Service;
