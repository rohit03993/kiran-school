export type Align = "left" | "center" | "right";

export type RichPart =
  | { kind: "text"; text: string }
  | { kind: "br" }
  | { kind: "hr" }
  | { kind: "strong" | "em" | "u" | "s"; parts: RichPart[] }
  | { kind: "link"; href: string; parts: RichPart[] }
  | { kind: "ul" | "ol"; items: RichPart[][] }
  | { kind: "p" | "h3" | "h4" | "quote"; align?: Align; parts: RichPart[] };

const safeHref = /^(https?:\/\/|mailto:|tel:|\/(?!\/))/i;

const inlineTag: Record<string, "strong" | "em" | "u" | "s"> = {
  strong: "strong",
  b: "strong",
  em: "em",
  i: "em",
  u: "u",
  s: "s",
  strike: "s",
  del: "s",
};

const blockTag: Record<string, "p" | "h3" | "h4" | "quote"> = {
  p: "p",
  div: "p",
  h1: "h3",
  h2: "h3",
  h3: "h3",
  h4: "h4",
  h5: "h4",
  h6: "h4",
  blockquote: "quote",
};

const dropTag = new Set(["script", "style", "iframe", "object", "embed", "noscript"]);

export function isSafeHref(value: string) {
  const href = value.trim();
  return safeHref.test(href) && !/[\s"'<>]/.test(href);
}

export function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function unescapeText(value: string) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

export function formatHtml(source: string) {
  return toHtml(richParts(source));
}

export function hasBlocks(source: string) {
  return richParts(source).some(isBlock);
}

export function richParts(source: string): RichPart[] {
  const input = source ?? "";
  if (!input) return [];
  if (!input.includes("<")) return lines(input);
  return parseNodes(input, 0, null).parts;
}

function lines(source: string): RichPart[] {
  const parts: RichPart[] = [];
  unescapeText(source).split("\n").forEach((line, index) => {
    if (index) parts.push({ kind: "br" });
    if (line) parts.push({ kind: "text", text: line });
  });
  return parts;
}

function toHtml(parts: RichPart[]): string {
  return parts
    .map((part) => {
      if (part.kind === "text") return escapeText(part.text);
      if (part.kind === "br") return "<br>";
      if (part.kind === "hr") return "<hr>";
      if (part.kind === "strong" || part.kind === "em" || part.kind === "u" || part.kind === "s") {
        const inner = toHtml(part.parts);
        return inner ? `<${part.kind}>${inner}</${part.kind}>` : "";
      }
      if (part.kind === "link") {
        const inner = toHtml(part.parts);
        return inner && isSafeHref(part.href) ? `<a href="${escapeText(part.href)}">${inner}</a>` : inner;
      }
      if (part.kind === "ul" || part.kind === "ol") {
        const items = part.items.map((item) => `<li>${toHtml(item)}</li>`).join("");
        return items ? `<${part.kind}>${items}</${part.kind}>` : "";
      }
      if (part.kind === "p" || part.kind === "h3" || part.kind === "h4" || part.kind === "quote") {
        const tag = part.kind === "quote" ? "blockquote" : part.kind;
        const inner = toHtml(part.parts);
        if (!inner) return "";
        const style = part.align && part.align !== "left" ? ` style="text-align:${part.align}"` : "";
        return `<${tag}${style}>${inner}</${tag}>`;
      }
      return "";
    })
    .join("");
}

function isBlock(part: RichPart) {
  return part.kind === "p" || part.kind === "h3" || part.kind === "h4" || part.kind === "quote" || part.kind === "ul" || part.kind === "ol" || part.kind === "hr";
}

type Tag = { name: string; closing: boolean; attrs: string; end: number };

function readTag(input: string, index: number): Tag | null {
  const match = /^<(\/)?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/i.exec(input.slice(index));
  if (!match) return null;
  return { closing: Boolean(match[1]), name: match[2].toLowerCase(), attrs: match[3], end: index + match[0].length };
}

function readAlign(attrs: string): Align | undefined {
  const style = /text-align\s*:\s*(left|center|right)/i.exec(attrs);
  const align = style?.[1] || /\balign\s*=\s*["']?(left|center|right)/i.exec(attrs)?.[1];
  if (align === "left" || align === "center" || align === "right") return align;
  return undefined;
}

function readHref(attrs: string) {
  const match = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i.exec(attrs);
  return unescapeText(match?.[1] || match?.[2] || match?.[3] || "").trim();
}

function wrapStyle(parts: RichPart[], attrs: string): RichPart[] {
  if (!parts.length) return [];
  let next = parts;
  if (/font-weight\s*:\s*(bold|[6-9]00)/i.test(attrs)) next = [{ kind: "strong", parts: next }];
  if (/font-style\s*:\s*italic/i.test(attrs)) next = [{ kind: "em", parts: next }];
  if (/text-decoration[^;]*underline/i.test(attrs)) next = [{ kind: "u", parts: next }];
  if (/text-decoration[^;]*line-through/i.test(attrs)) next = [{ kind: "s", parts: next }];
  return next;
}

function parseNodes(input: string, index: number, stop: string | null): { parts: RichPart[]; i: number } {
  const parts: RichPart[] = [];
  let text = "";
  const flush = () => {
    if (!text) return;
    const decoded = unescapeText(text);
    if (decoded) parts.push({ kind: "text", text: decoded });
    text = "";
  };

  while (index < input.length) {
    if (input[index] !== "<") {
      text += input[index];
      index += 1;
      continue;
    }
    if (input.startsWith("<!--", index)) {
      const end = input.indexOf("-->", index + 4);
      index = end === -1 ? input.length : end + 3;
      continue;
    }
    const tag = readTag(input, index);
    if (!tag) {
      text += input[index];
      index += 1;
      continue;
    }
    if (tag.closing) {
      if (stop && tag.name === stop) {
        flush();
        return { parts, i: tag.end };
      }
      index = tag.end;
      continue;
    }
    if (dropTag.has(tag.name)) {
      flush();
      const close = input.toLowerCase().indexOf(`</${tag.name}>`, tag.end);
      index = close === -1 ? input.length : close + tag.name.length + 3;
      continue;
    }
    if (tag.name === "br" || tag.name === "hr") {
      flush();
      parts.push({ kind: tag.name });
      index = tag.end;
      continue;
    }
    const inline = inlineTag[tag.name];
    if (inline) {
      flush();
      const inner = parseNodes(input, tag.end, tag.name);
      if (inner.parts.length) parts.push({ kind: inline, parts: inner.parts });
      index = inner.i;
      continue;
    }
    if (tag.name === "a") {
      flush();
      const href = readHref(tag.attrs);
      const inner = parseNodes(input, tag.end, "a");
      if (inner.parts.length && isSafeHref(href)) parts.push({ kind: "link", href, parts: inner.parts });
      else parts.push(...inner.parts);
      index = inner.i;
      continue;
    }
    if (tag.name === "ul" || tag.name === "ol") {
      flush();
      const list = parseList(input, tag.end, tag.name);
      if (list.items.length) parts.push({ kind: tag.name, items: list.items });
      index = list.i;
      continue;
    }
    if (tag.name === "span" || tag.name === "font") {
      flush();
      const inner = parseNodes(input, tag.end, tag.name);
      parts.push(...wrapStyle(inner.parts, tag.attrs));
      index = inner.i;
      continue;
    }
    const block = blockTag[tag.name];
    if (block) {
      flush();
      const inner = parseNodes(input, tag.end, tag.name);
      const align = readAlign(tag.attrs);
      if (inner.parts.length) parts.push({ kind: block, ...(align && align !== "left" ? { align } : {}), parts: inner.parts });
      index = inner.i;
      continue;
    }
    index = tag.end;
  }

  flush();
  return { parts, i: index };
}

function parseList(input: string, index: number, name: "ul" | "ol"): { items: RichPart[][]; i: number } {
  const items: RichPart[][] = [];
  while (index < input.length) {
    if (input[index] !== "<") {
      index += 1;
      continue;
    }
    const tag = readTag(input, index);
    if (!tag) break;
    if (tag.closing && tag.name === name) return { items, i: tag.end };
    if (!tag.closing && tag.name === "li") {
      const inner = parseNodes(input, tag.end, "li");
      items.push(inner.parts.length ? inner.parts : [{ kind: "br" }]);
      index = inner.i;
      continue;
    }
    if (!tag.closing && (tag.name === "ul" || tag.name === "ol")) {
      const nested = parseList(input, tag.end, tag.name);
      const node: RichPart = { kind: tag.name, items: nested.items };
      if (items.length) items[items.length - 1].push(node);
      else items.push([node]);
      index = nested.i;
      continue;
    }
    index = tag.end;
  }
  return { items, i: index };
}

export function plainText(source: string) {
  const walk = (parts: RichPart[]): string =>
    parts
      .map((part) => {
        if (part.kind === "text") return part.text;
        if (part.kind === "br" || part.kind === "hr") return "\n";
        if (part.kind === "ul" || part.kind === "ol") return part.items.map((item) => walk(item)).join("\n");
        if (part.kind === "p" || part.kind === "h3" || part.kind === "h4" || part.kind === "quote") return `${walk(part.parts)}\n`;
        if (part.kind === "strong" || part.kind === "em" || part.kind === "u" || part.kind === "s" || part.kind === "link") return walk(part.parts);
        return "";
      })
      .join("");
  return walk(richParts(source)).replace(/\n+$/g, "");
}
