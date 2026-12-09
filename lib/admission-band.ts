import { plainText } from "./rich-text";

export type AdmissionPhone = { label: string; number: string };

export function readAdmission(body: string) {
  const plain = (body || "").includes("<") ? plainText(body) : body || "";
  const prose: string[] = [];
  const lines: AdmissionPhone[] = [];
  for (const piece of plain.split(/(?<=\.)\s+|\n+/)) {
    const sentence = piece.trim();
    if (!sentence || /^\d+\.?$/.test(sentence)) continue;
    const numbers = sentence.match(/\+\d[\d\s]{8,}\d/g);
    if (!numbers) {
      prose.push(sentence);
      continue;
    }
    const label = sentence.split(/\+\d/)[0].replace(/[:\s]+$/, "").replace(/\s+or$/i, "").replace(/^\d+\.\s*/, "").trim() || "Call";
    numbers.forEach((number) => lines.push({ label, number: number.replace(/\s+/g, " ").trim() }));
  }
  return { prose: prose.join(" "), lines };
}

export function savedPhones(phones: unknown): AdmissionPhone[] {
  if (!Array.isArray(phones)) return [];
  return phones
    .map((item) => {
      const row = item as { label?: unknown; number?: unknown };
      return { label: String(row?.label ?? "").trim(), number: String(row?.number ?? "").trim() };
    })
    .filter((row) => row.number);
}

export function admissionView(body: string, phones: unknown) {
  const rows = savedPhones(phones);
  if (rows.length) return { prose: body || "", lines: rows };
  return readAdmission(body || "");
}
