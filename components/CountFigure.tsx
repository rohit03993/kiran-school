"use client";

import { useEffect, useState } from "react";

function parseFigure(value: string) {
  const raw = value.trim();
  const match = raw.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (!match) return null;
  const digits = match[2];
  const number = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(number)) return null;
  return {
    prefix: match[1],
    number,
    suffix: match[3],
    grouped: digits.includes(","),
    decimals: digits.includes(".") ? digits.split(".")[1].length : 0,
  };
}

function formatFigure(parsed: NonNullable<ReturnType<typeof parseFigure>>, amount: number) {
  const rounded = parsed.decimals ? amount.toFixed(parsed.decimals) : String(Math.round(amount));
  const body = parsed.grouped ? Number(rounded).toLocaleString("en-IN") : rounded;
  return `${parsed.prefix}${body}${parsed.suffix}`;
}

function startAmount(parsed: NonNullable<ReturnType<typeof parseFigure>>) {
  if (!parsed.suffix && parsed.number >= 1900 && parsed.number <= 2100) {
    return Math.max(0, parsed.number - 28);
  }
  return Math.max(0, Math.round(parsed.number * 0.62));
}

export function CountFigure({ value, className }: { value: string; className?: string }) {
  const parsed = parseFigure(value);
  const [shown, setShown] = useState(parsed ? formatFigure(parsed, startAmount(parsed)) : value);

  useEffect(() => {
    const next = parseFigure(value);
    if (!next) {
      setShown(value);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(value);
      return;
    }
    const from = startAmount(next);
    const to = next.number;
    const duration = Math.min(1800, Math.max(900, Math.abs(to - from) * 10));
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setShown(formatFigure(next, from + (to - from) * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
      else setShown(value);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [value]);

  return <span className={className}>{shown}</span>;
}

export function useFigureCycle(length: number, wait = 2200) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % length);
    }, wait);
    return () => window.clearInterval(timer);
  }, [length, wait]);

  return active;
}
