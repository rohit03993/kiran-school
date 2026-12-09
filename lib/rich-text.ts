export type RichPart =
  | { kind: "text"; text: string }
  | { kind: "br" }
  | { kind: "strong"; parts: RichPart[] }
  | { kind: "link"; href: string; parts: RichPart[] };

const safeHref = /^(https?:\/\/|mailto:|tel:|\/(?!\/))/i;

export function isSafeHref(value: string) {
  const href = value.trim();
  return safeHref.test(href) && !/[\s"'<>]/.test(href);
}

export function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeLoose(value: string) {
  return value.replace(/&(?!amp;|lt;|gt;|quot;|#39;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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
  const input = source ?? "";
  if (!/<(strong|b|a |br)\b/i.test(input)) return escapeText(input).replace(/\n/g, "<br>");

  const parts: string[] = [];
  const re = /<strong>|<\/strong>|<b>|<\/b>|<br\s*\/?>|<a href="([^"]*)">|<\/a>/gi;
  let last = 0;
  let strong = 0;
  let links = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(input))) {
    parts.push(escapeLoose(input.slice(last, match.index)));
    const token = match[0].toLowerCase();
    if (token === "<strong>" || token === "<b>") {
      strong += 1;
      parts.push("<strong>");
    } else if ((token === "</strong>" || token === "</b>") && strong > 0) {
      strong -= 1;
      parts.push("</strong>");
    } else if (token.startsWith("<br")) parts.push("<br>");
    else if (token.startsWith("<a ") && isSafeHref(match[1])) {
      links += 1;
      parts.push(`<a href="${escapeText(match[1])}">`);
    } else if (token === "</a>" && links > 0) {
      links -= 1;
      parts.push("</a>");
    }
    last = re.lastIndex;
  }
  parts.push(escapeLoose(input.slice(last)));
  return parts.join("");
}

export function richParts(source: string): RichPart[] {
  const html = formatHtml(source);
  const root: RichPart[] = [];
  const stack: { parts: RichPart[]; href?: string }[] = [{ parts: root }];
  const re = /<strong>|<\/strong>|<br>|<a href="([^"]*)">|<\/a>/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    pushText(stack[stack.length - 1].parts, unescapeText(html.slice(last, match.index)));
    const token = match[0];
    if (token === "<strong>") stack.push({ parts: [] });
    else if (token === "</strong>" && stack.length > 1 && !stack[stack.length - 1].href) close(stack, "strong");
    else if (token === "<br>") stack[stack.length - 1].parts.push({ kind: "br" });
    else if (token.startsWith("<a ")) stack.push({ parts: [], href: match[1] });
    else if (token === "</a>" && stack.length > 1 && stack[stack.length - 1].href) close(stack, "link");
    last = re.lastIndex;
  }
  pushText(stack[stack.length - 1].parts, unescapeText(html.slice(last)));
  while (stack.length > 1) close(stack, stack[stack.length - 1].href ? "link" : "strong");
  return root;
}

function pushText(parts: RichPart[], text: string) {
  if (text) parts.push({ kind: "text", text });
}

function close(stack: { parts: RichPart[]; href?: string }[], kind: "strong" | "link") {
  const closed = stack.pop();
  const parent = stack[stack.length - 1] ?? stack[0];
  if (!closed || !parent) return;
  if (kind === "link" && closed.href && isSafeHref(closed.href)) parent.parts.push({ kind: "link", href: closed.href, parts: closed.parts });
  else if (kind === "strong") parent.parts.push({ kind: "strong", parts: closed.parts });
  else parent.parts.push(...closed.parts);
}

export function plainText(source: string) {
  const walk = (parts: RichPart[]): string =>
    parts
      .map((part) => {
        if (part.kind === "text") return part.text;
        if (part.kind === "br") return "\n";
        return walk(part.parts);
      })
      .join("");
  return walk(richParts(source));
}
