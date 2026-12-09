import { richParts, type RichPart } from "@/lib/rich-text";

export function RichText({ value, className }: { value?: string; className?: string }) {
  return <span className={className}>{draw(richParts(value || ""), "t")}</span>;
}

function draw(parts: RichPart[], prefix: string) {
  return parts.map((part, index) => {
    const key = `${prefix}-${index}`;
    if (part.kind === "text") return part.text;
    if (part.kind === "br") return <br key={key} />;
    if (part.kind === "strong") return <strong key={key}>{draw(part.parts, key)}</strong>;
    const outside = /^https?:/i.test(part.href);
    return (
      <a
        key={key}
        href={part.href}
        className="underline decoration-current underline-offset-2"
        {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {draw(part.parts, key)}
      </a>
    );
  });
}
