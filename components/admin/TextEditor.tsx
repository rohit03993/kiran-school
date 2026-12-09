"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { escapeText, formatHtml, isSafeHref } from "@/lib/rich-text";

const editorClass =
  "min-h-36 whitespace-pre-wrap px-4 py-3 text-[15px] leading-7 text-ink outline-none [&_a]:text-maroon [&_a]:underline [&_blockquote]:my-0 [&_blockquote]:border-l-2 [&_blockquote]:border-gold [&_blockquote]:pl-3 [&_h3]:m-0 [&_h3]:text-lg [&_h3]:font-bold [&_h4]:m-0 [&_h4]:font-semibold [&_ol]:my-0 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:m-0 [&_ul]:my-0 [&_ul]:list-disc [&_ul]:pl-5 [&>*+*]:mt-3";

export function TextEditor({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<Range | null>(null);
  const linkInput = useRef<HTMLInputElement>(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkValue, setLinkValue] = useState("");
  const [linkError, setLinkError] = useState("");
  const [marks, setMarks] = useState({
    bold: false,
    italic: false,
    underline: false,
    strike: false,
    ul: false,
    ol: false,
    left: false,
    center: false,
    right: false,
    format: "p",
  });

  useEffect(() => {
    const el = box.current;
    if (!el || document.activeElement === el) return;
    el.innerHTML = formatHtml(value);
  }, [value]);

  useEffect(() => {
    if (linkOpen) linkInput.current?.focus();
  }, [linkOpen]);

  function commit() {
    const next = formatHtml(serialize(box.current));
    if (next !== formatHtml(value)) onChange(next);
  }

  function remember() {
    const selection = window.getSelection();
    const el = box.current;
    if (!selection || !selection.rangeCount || !el) return;
    const current = selection.getRangeAt(0);
    if (el.contains(current.commonAncestorContainer)) range.current = current.cloneRange();
  }

  function restore() {
    const selection = window.getSelection();
    if (!selection || !range.current) return;
    selection.removeAllRanges();
    selection.addRange(range.current);
  }

  function refresh() {
    try {
      const raw = String(document.queryCommandValue("formatBlock") || "");
      const name = raw.toLowerCase().replace(/[<>]/g, "");
      setMarks({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        strike: document.queryCommandState("strikeThrough"),
        ul: document.queryCommandState("insertUnorderedList"),
        ol: document.queryCommandState("insertOrderedList"),
        left: document.queryCommandState("justifyLeft"),
        center: document.queryCommandState("justifyCenter"),
        right: document.queryCommandState("justifyRight"),
        format: name === "h1" || name === "h2" || name === "h3" ? "h3" : name === "h4" || name === "h5" || name === "h6" ? "h4" : "p",
      });
    } catch {
      /* The browser has no text selected yet. */
    }
  }

  function run(command: string, argument?: string) {
    box.current?.focus();
    try {
      document.execCommand(command, false, argument);
    } catch {
      /* This browser does not support that command. */
    }
    commit();
    refresh();
  }

  function applyFormat(tag: string) {
    box.current?.focus();
    restore();
    document.execCommand("formatBlock", false, `<${tag}>`);
    commit();
    refresh();
  }

  function openLink() {
    remember();
    const selection = window.getSelection();
    const node = selection?.anchorNode;
    const anchor = node instanceof Element ? node.closest("a") : node?.parentElement?.closest("a");
    setLinkValue(anchor?.getAttribute("href") || "");
    setLinkError("");
    setLinkOpen(true);
  }

  function applyLink() {
    const href = linkValue.trim();
    if (!isSafeHref(href)) {
      setLinkError("Use /contact for this site, or https://, mailto:, or tel:.");
      return;
    }
    box.current?.focus();
    restore();
    const selection = window.getSelection();
    if (!selection || !selection.rangeCount || selection.isCollapsed) {
      document.execCommand("insertHTML", false, `<a href="${escapeText(href)}">${escapeText(href)}</a>`);
    } else {
      document.execCommand("createLink", false, href);
    }
    setLinkOpen(false);
    setLinkError("");
    commit();
  }

  return (
    <div className="mt-2 overflow-hidden rounded-2xl border border-black/10 bg-white focus-within:border-maroon/30">
      <div className="flex flex-wrap items-center gap-1 border-b border-black/10 bg-[#f6f7f7] px-2 py-1.5" role="toolbar" aria-label="Text formatting">
        <select
          aria-label="Text style"
          className="h-8 rounded-md border border-black/10 bg-white px-2 text-xs font-semibold text-ink"
          value={marks.format}
          onMouseDown={remember}
          onChange={(event) => applyFormat(event.target.value)}
        >
          <option value="p">Paragraph</option>
          <option value="h3">Heading</option>
          <option value="h4">Small heading</option>
        </select>
        <span className="mx-0.5 h-5 w-px bg-black/10" />
        <Tool label="Bold" pressed={marks.bold} onClick={() => run("bold")}>
          <span className="text-sm font-bold">B</span>
        </Tool>
        <Tool label="Italic" pressed={marks.italic} onClick={() => run("italic")}>
          <span className="text-sm italic">I</span>
        </Tool>
        <Tool label="Underline" pressed={marks.underline} onClick={() => run("underline")}>
          <span className="text-sm underline">U</span>
        </Tool>
        <Tool label="Strikethrough" pressed={marks.strike} onClick={() => run("strikeThrough")}>
          <span className="text-sm line-through">S</span>
        </Tool>
        <span className="mx-0.5 h-5 w-px bg-black/10" />
        <Tool label="Bullet list" pressed={marks.ul} onClick={() => run("insertUnorderedList")}>
          <ListIcon ordered={false} />
        </Tool>
        <Tool label="Numbered list" pressed={marks.ol} onClick={() => run("insertOrderedList")}>
          <ListIcon ordered />
        </Tool>
        <span className="mx-0.5 h-5 w-px bg-black/10" />
        <Tool label="Align left" pressed={marks.left && !marks.center && !marks.right} onClick={() => run("justifyLeft")}>
          <AlignIcon side="left" />
        </Tool>
        <Tool label="Align centre" pressed={marks.center} onClick={() => run("justifyCenter")}>
          <AlignIcon side="center" />
        </Tool>
        <Tool label="Align right" pressed={marks.right} onClick={() => run("justifyRight")}>
          <AlignIcon side="right" />
        </Tool>
        <span className="mx-0.5 h-5 w-px bg-black/10" />
        <Tool label="Add link" pressed={linkOpen} onClick={openLink}>
          <LinkIcon />
        </Tool>
        <Tool label="Remove link" onClick={() => run("unlink")}>
          <UnlinkIcon />
        </Tool>
        <Tool label="Quote" onClick={() => applyFormat("blockquote")}>
          <span className="font-serif text-base leading-none">”</span>
        </Tool>
        <Tool label="Line" onClick={() => run("insertHorizontalRule")}>
          <span className="text-xs font-bold">—</span>
        </Tool>
        <span className="mx-0.5 h-5 w-px bg-black/10" />
        <Tool
          label="Clear formatting"
          onClick={() => {
            box.current?.focus();
            document.execCommand("removeFormat");
            document.execCommand("unlink");
            document.execCommand("formatBlock", false, "<p>");
            commit();
            refresh();
          }}
        >
          <span className="text-[11px] font-bold">Tx</span>
        </Tool>
        <Tool label="Undo" onClick={() => run("undo")}>
          <span className="text-sm">↩</span>
        </Tool>
        <Tool label="Redo" onClick={() => run("redo")}>
          <span className="text-sm">↪</span>
        </Tool>
      </div>
      {linkOpen ? (
        <div className="flex flex-wrap items-center gap-2 border-b border-black/10 bg-white px-3 py-2">
          <input
            ref={linkInput}
            value={linkValue}
            onChange={(event) => setLinkValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                applyLink();
              }
            }}
            placeholder="/contact or https://"
            aria-label="Link address"
            className="h-9 min-w-0 flex-1 rounded-lg border border-black/10 px-3 text-sm"
          />
          <button type="button" className="h-9 rounded-lg bg-maroon px-3 text-sm font-semibold text-white" onClick={applyLink}>
            Add link
          </button>
          <button type="button" className="h-9 rounded-lg px-3 text-sm font-semibold text-ink/70" onClick={() => setLinkOpen(false)}>
            Cancel
          </button>
          <p className={`w-full text-xs leading-5 ${linkError ? "font-semibold text-red-700" : "text-ink/55"}`}>{linkError || "Select the words, then add the address. A web address opens in a new tab."}</p>
        </div>
      ) : null}
      <div
        ref={box}
        contentEditable
        role="textbox"
        aria-multiline="true"
        className={editorClass}
        onBlur={commit}
        onMouseUp={() => {
          remember();
          refresh();
        }}
        onKeyUp={() => {
          remember();
          refresh();
        }}
        onPaste={(event) => {
          event.preventDefault();
          const html = event.clipboardData.getData("text/html");
          const text = event.clipboardData.getData("text/plain");
          if (html) {
            const holder = document.createElement("div");
            holder.innerHTML = html;
            const clean = formatHtml(serialize(holder));
            if (clean) document.execCommand("insertHTML", false, clean);
          } else if (text) {
            document.execCommand("insertText", false, text);
          }
          commit();
        }}
      />
    </div>
  );
}

function Tool({ label, pressed, onClick, children }: { label: string; pressed?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={pressed ?? false}
      className={`grid h-8 min-w-8 place-items-center rounded-md px-1.5 ${pressed ? "bg-white text-maroon shadow-sm" : "text-[#1d2327] hover:bg-white"}`}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function ListIcon({ ordered }: { ordered: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {ordered ? <path d="M10 6h8M10 12h8M10 18h8M4 6h1M4 12h1M4 18h1" /> : <path d="M9 6h11M9 12h11M9 18h11" />}
      {ordered ? null : (
        <>
          <circle cx="4.5" cy="6" r="1" fill="currentColor" stroke="none" />
          <circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="4.5" cy="18" r="1" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

function AlignIcon({ side }: { side: "left" | "center" | "right" }) {
  const widths = side === "center" ? ["M6 6h12", "M4 12h16", "M7 18h10"] : side === "right" ? ["M8 6h12", "M4 12h16", "M10 18h10"] : ["M4 6h12", "M4 12h16", "M4 18h10"];
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {widths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" />
      <path d="M14 11a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1" />
    </svg>
  );
}

function UnlinkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" />
      <path d="M14 11a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1" />
      <path d="M4 4l16 16" />
    </svg>
  );
}

const blockTags = new Set(["DIV", "P", "UL", "OL", "LI", "H1", "H2", "H3", "H4", "H5", "H6", "BLOCKQUOTE", "HR"]);

function serialize(root: HTMLElement | null) {
  if (!root) return "";
  return renderMixed(root, true).replace(/^(?:<br>)+|(?:<br>)+$/g, "");
}

function renderMixed(parent: Node, wrapLoose: boolean) {
  const nodes = Array.from(parent.childNodes);
  const hasBlock = nodes.some((node) => node instanceof HTMLElement && blockTags.has(node.tagName));
  if (!hasBlock) return trimBreaks(renderInline(parent));
  let out = "";
  let loose = "";
  const flush = () => {
    const inner = trimBreaks(loose);
    if (inner) out += wrapLoose ? `<p>${inner}</p>` : inner;
    loose = "";
  };
  nodes.forEach((node) => {
    if (node instanceof HTMLElement && blockTags.has(node.tagName)) {
      flush();
      out += renderBlock(node);
      return;
    }
    loose += renderInlineNode(node);
  });
  flush();
  return out;
}

function renderBlock(el: HTMLElement): string {
  const tag = el.tagName;
  if (tag === "HR") return "<hr>";
  if (tag === "UL" || tag === "OL") {
    const items = Array.from(el.children)
      .filter((child) => child.tagName === "LI")
      .map((child) => `<li>${renderMixed(child, false)}</li>`);
    return items.length ? `<${tag.toLowerCase()}>${items.join("")}</${tag.toLowerCase()}>` : "";
  }
  if (tag === "LI") {
    const inner = renderMixed(el, false);
    return inner ? `<ul><li>${inner}</li></ul>` : "";
  }
  const name = tag === "BLOCKQUOTE" ? "blockquote" : tag === "H1" || tag === "H2" || tag === "H3" ? "h3" : tag === "H4" || tag === "H5" || tag === "H6" ? "h4" : "p";
  const inner = trimBreaks(renderMixed(el, false));
  if (!inner) return "";
  const align = readAlign(el);
  const style = align && align !== "left" ? ` style="text-align:${align}"` : "";
  return `<${name}${style}>${inner}</${name}>`;
}

function readAlign(el: HTMLElement) {
  const style = el.getAttribute("style") || "";
  const found = /text-align\s*:\s*(left|center|right)/i.exec(style)?.[1] || el.getAttribute("align") || "";
  return found.toLowerCase() === "center" || found.toLowerCase() === "right" || found.toLowerCase() === "left" ? found.toLowerCase() : "";
}

function renderInline(parent: Node) {
  return Array.from(parent.childNodes).map(renderInlineNode).join("");
}

function renderInlineNode(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return escapeText((node.textContent || "").replace(/\u00a0/g, " "));
  if (!(node instanceof HTMLElement)) return "";
  const tag = node.tagName;
  if (tag === "BR") return "<br>";
  if (blockTags.has(tag)) return renderBlock(node);
  const inner = () => Array.from(node.childNodes).map(renderInlineNode).join("");
  if (tag === "STRONG" || tag === "B") return wrap("strong", inner());
  if (tag === "EM" || tag === "I") return wrap("em", inner());
  if (tag === "U") return wrap("u", inner());
  if (tag === "S" || tag === "STRIKE" || tag === "DEL") return wrap("s", inner());
  if (tag === "A") {
    const href = (node.getAttribute("href") || "").trim();
    const body = inner();
    return body && isSafeHref(href) ? `<a href="${escapeText(href)}">${body}</a>` : body;
  }
  if (tag === "SPAN" || tag === "FONT") {
    let body = inner();
    const style = node.getAttribute("style") || "";
    if (/font-weight\s*:\s*(bold|[6-9]00)/i.test(style)) body = wrap("strong", body);
    if (/font-style\s*:\s*italic/i.test(style)) body = wrap("em", body);
    if (/text-decoration[^;]*underline/i.test(style)) body = wrap("u", body);
    if (/text-decoration[^;]*line-through/i.test(style)) body = wrap("s", body);
    return body;
  }
  return inner();
}

function wrap(tag: string, inner: string) {
  return inner ? `<${tag}>${inner}</${tag}>` : "";
}

function trimBreaks(html: string) {
  return html.replace(/^(?:<br>)+|(?:<br>)+$/g, "");
}
