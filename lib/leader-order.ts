export function titledLeaderName(name: string) {
  const value = name.trim();
  if (!value) return value;
  if (/^(dr|mr|mrs|ms|miss|smt)\.?\s+/i.test(value)) return value;
  return `Mr. ${value}`;
}

export function orderLeaders<T extends { role: string }>(people: T[]) {
  const rank = (role: string) => {
    const text = role.toLowerCase();
    if (text.includes("vice")) return 1;
    if (text.includes("chair") || (text.includes("director") && !text.includes("managing"))) return 0;
    return text.includes("managing") ? 2 : 3;
  };
  return [...people].sort((left, right) => rank(left.role) - rank(right.role));
}
