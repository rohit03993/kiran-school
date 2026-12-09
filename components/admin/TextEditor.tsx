"use client";

import { useEffect, useRef } from "react";
import { escapeText, formatHtml, isSafeHref } from "@/lib/rich-text";

export function TextEditor({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || document.activeElement === el) return;
    el.innerHTML = formatHtml(value);
  }, [value]);

  function commit() {
    const next = formatHtml(serialize(box.current));
    if (next !== formatHtml(value)) onChange(next);
  }

  function addLink() {
    const selection = window.getSelection();
    const range = selection && selection.rangeCount ? selection.getRangeAt(0) : null;
    const address = window.prompt("Type the address. A page on this site starts with /. An outside page starts with https://");
    if (!address) return;
    const href = address.trim();
    if (!isSafeHref(href)) {
      window.alert("Use an address that starts with /, https://, mailto:, or tel:.");
      return;
    }
    box.current?.focus();
    if (range && selection) {
      selection.removeAllRanges();
      selection.addRange(range);
    }
    document.execCommand("createLink", false, href);
    commit();
  }

  return (
    <div className="mt-2 overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div className="flex flex-wrap gap-1 border-b border-black/10 bg-mist px-2 py-1.5">
        <button type="button" className="rounded-lg px-3 py-1.5 text-sm font-bold text-maroon hover:bg-white" onMouseDown={(event) => event.preventDefault()} onClick={() => { document.execCommand("bold"); commit(); }}>
          Bold
        </button>
        <button type="button" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-maroon underline hover:bg-white" onMouseDown={(event) => event.preventDefault()} onClick={addLink}>
          Link
        </button>
        <button
          type="button"
          className="rounded-lg px-3 py-1.5 text-sm font-semibold text-ink/70 hover:bg-white"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            document.execCommand("unlink");
            document.execCommand("removeFormat");
            commit();
          }}
        >
          Clear
        </button>
      </div>
      <div
        ref={box}
        contentEditable
        role="textbox"
        aria-multiline="true"
        className="min-h-28 px-4 py-3 text-sm leading-6 outline-none [&_a]:underline"
        onBlur={commit}
        onPaste={(event) => {
          event.preventDefault();
          const text = event.clipboardData.getData("text/plain");
          document.execCommand("insertText", false, text);
        }}
      />
      <p className="border-t border-black/5 px-4 py-2 text-xs leading-5 text-ink/55">
        Select the words. Press Bold to make them strong, or Link to open a page. Press Enter for a new line.
      </p>
    </div>
  );
}

function serialize(root: HTMLElement | null) {
  if (!root) return "";
  let out = "";
  function walk(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) {
      out += escapeText(node.textContent || "");
      return;
    }
    if (!(node instanceof HTMLElement)) return;
    const tag = node.tagName;
    if (tag === "BR") {
      out += "<br>";
      return;
    }
    if (tag === "STRONG" || tag === "B") {
      const before = out;
      node.childNodes.forEach(walk);
      if (out !== before) out = `${before}<strong>${out.slice(before.length)}</strong>`;
      return;
    }
    if (tag === "A") {
      const href = node.getAttribute("href") || "";
      const before = out;
      node.childNodes.forEach(walk);
      const inner = out.slice(before.length);
      out = before;
      out += inner && isSafeHref(href) ? `<a href="${escapeText(href)}">${inner}</a>` : inner;
      return;
    }
    if ((tag === "DIV" || tag === "P") && out && !out.endsWith("<br>")) out += "<br>";
    node.childNodes.forEach(walk);
  }
  root.childNodes.forEach(walk);
  return out.replace(/^(?:<br>)+|(?:<br>)+$/g, "");
}
