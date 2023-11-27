import { Button, Image, Link } from "@nextui-org/react";

export function Hero() {
  return (
    <div className="w-full lg:h-screen bg-gradient-to-br from-transparent via-primary-50 to-transparent grid grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-y-10 items-center h-full px-6">
        <h1 className="text-6xl text-center lg:text-start h-fit leading-relaxed font-extrabold">
          مرحبًا بك في عالم تطوير الويب الخاص بي!
        </h1>
        <p className="text-center lg:text-start">
          أنا مطور ويب ملتزم بإنشاء تجارب مستخدم استثنائية ومواقع ويب مبتكرة.
          أسعى دائمًا لتقديم الحلول التقنية الفعّالة والجذابة.
        </p>
        <div className="flex justify-center lg:justify-start w-full content-center">
          <Button
            as={Link}
            color="primary"
            target="_blank"
            href="https://wa.me/967772690663">
            تواصل معي
          </Button>
        </div>
      </div>
      <div className="flex items-center h-full p-12 justify-center lg:overflow-hidden">
        <Image className="h-fit w-fit" src="/hero.svg" alt="عبدالكريم صعصعه " />
      </div>
    </div>
  );
}
