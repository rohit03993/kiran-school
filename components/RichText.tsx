import { hasBlocks, richParts, type RichPart } from "@/lib/rich-text";

const styles =
  "[&_a]:underline [&_a]:decoration-current [&_a]:underline-offset-2 [&_blockquote]:border-l-2 [&_blockquote]:border-current [&_blockquote]:pl-3 [&_h3]:text-[1.15em] [&_h3]:font-bold [&_h4]:font-semibold [&_hr]:border-current [&_hr]:opacity-40 [&_ol]:my-0 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:m-0 [&_ul]:my-0 [&_ul]:list-disc [&_ul]:pl-5";

export function RichText({ value, className }: { value?: string; className?: string }) {
  const parts = richParts(value || "");
  if (!parts.length) return null;
  const block = parts.some(isBlockPart);
  const Tag = block ? "div" : "span";
  const gap = block ? "[&>*+*]:mt-3" : "";
  return <Tag className={[styles, gap, className].filter(Boolean).join(" ")}>{draw(parts, "t")}</Tag>;
}

export function RichHeading({
  as: Tag,
  value,
  className,
}: {
  as: "h2" | "h3";
  value?: string;
  className?: string;
}) {
  if (hasBlocks(value || "")) return <div className={className}><RichText value={value} /></div>;
  return (
    <Tag className={className}>
      <RichText value={value} />
    </Tag>
  );
}

function isBlockPart(part: RichPart) {
  return part.kind === "p" || part.kind === "h3" || part.kind === "h4" || part.kind === "quote" || part.kind === "ul" || part.kind === "ol" || part.kind === "hr";
}

function draw(parts: RichPart[], prefix: string) {
  return parts.map((part, index) => {
    const key = `${prefix}-${index}`;
    if (part.kind === "text") return part.text;
    if (part.kind === "br") return <br key={key} />;
    if (part.kind === "hr") return <hr key={key} />;
    if (part.kind === "strong" || part.kind === "em" || part.kind === "u" || part.kind === "s") {
      const Tag = part.kind === "em" ? "em" : part.kind === "u" ? "u" : part.kind === "s" ? "s" : "strong";
      return <Tag key={key}>{draw(part.parts, key)}</Tag>;
    }
    if (part.kind === "ul" || part.kind === "ol") {
      const Tag = part.kind;
      return (
        <Tag key={key}>
          {part.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{draw(item, `${key}-${itemIndex}`)}</li>
          ))}
        </Tag>
      );
    }
    if (part.kind === "link") {
      const outside = /^https?:/i.test(part.href);
      return (
        <a key={key} href={part.href} {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {draw(part.parts, key)}
        </a>
      );
    }
    if (part.kind === "p" || part.kind === "h3" || part.kind === "h4" || part.kind === "quote") {
      const Tag = part.kind === "quote" ? "blockquote" : part.kind;
      return (
        <Tag key={key} style={part.align ? { textAlign: part.align } : undefined}>
          {draw(part.parts, key)}
        </Tag>
      );
    }
    return null;
  });
}
