"use client";

import { useEffect } from "react";

export function HashJump({ base }: { base: string }) {
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (id) window.location.replace(`${base}?part=${encodeURIComponent(id)}`);
  }, [base]);
  return null;
}
