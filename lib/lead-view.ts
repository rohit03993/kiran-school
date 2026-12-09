export function readLead(message: string) {
  const fields: { label: string; value: string }[] = [];
  const notes: string[] = [];
  for (const raw of message.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const match = /^([A-Za-z][A-Za-z ]{1,32}):\s*(.+)$/.exec(line);
    if (match) fields.push({ label: match[1], value: match[2] });
    else notes.push(line);
  }
  return { fields, notes };
}

export function leadTone(type: string) {
  if (type === "Admissions") return "bg-maroon text-white";
  if (type === "Campus visit") return "bg-gold text-maroon";
  if (type === "Careers") return "bg-[#30002F] text-[#E5BD65]";
  return "bg-mist text-maroon";
}

export function leadWhen(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
