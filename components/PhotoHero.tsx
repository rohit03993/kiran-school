import Image from "next/image";
import { Container } from "./ui";

export function PhotoHero({
  kicker,
  title,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <div className="relative aspect-[4/3] bg-[#1A120C] lg:aspect-auto lg:h-[48vh] lg:min-h-[320px]">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/30 to-transparent" />
      <Container className="absolute inset-x-0 bottom-0 pb-16 pr-28 text-white lg:pb-10 lg:pr-8">
        <p className="text-sm uppercase tracking-[0.14em]">{kicker}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
      </Container>
    </div>
  );
}
