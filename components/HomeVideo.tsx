import { Container, GoldBar } from "./ui";

export function HomeVideo({
  video,
  title,
  text,
}: {
  video?: string;
  title?: string;
  text?: string;
}) {
  if (!video?.trim()) return null;
  return (
    <section id="film" className="relative z-40 scroll-mt-24 bg-white py-10 lg:py-14">
      <Container>
        <h2 className="text-center text-[1.85rem] font-bold tracking-tight text-maroon sm:text-5xl">{title || "Campus film"}</h2>
        <GoldBar align="center" className="mt-4" />
        {text ? <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-ink/70">{text}</p> : null}
        <div className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-[24px] bg-[#1A120C] shadow-card">
          <video className="aspect-[4/3] h-auto w-full object-cover" src={video} controls playsInline preload="metadata" />
        </div>
      </Container>
    </section>
  );
}
