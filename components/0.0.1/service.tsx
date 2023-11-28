import { ServiceProps } from "@/types";
import { Card, CardBody, CardHeader, Image } from "@nextui-org/react";
import React from "react";

function Service({ title, description, img }: ServiceProps) {
  return (
    <Card>
      <CardHeader>
        <Image src={img} alt={title} />
      </CardHeader>
      <CardBody className="flex flex-col justify-center items-center p-3 gap-y-3">
        <div className="text-lg font-bold text-center">{title}</div>
        <div className="text-center">{description}</div>
      </CardBody>
    </Card>
  );
}

export default Service;
