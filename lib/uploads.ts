import { existsSync } from "fs";
import path from "path";

function projectRoots() {
  const roots = new Set<string>();
  const add = (dir: string) => {
    if (existsSync(path.join(dir, "package.json")) && existsSync(path.join(dir, "public"))) roots.add(dir);
  };
  add(process.cwd());
  add("/home/saujiyangroup/htdocs/saujiyansgroup.com");
  let current = process.cwd();
  for (let step = 0; step < 5; step += 1) {
    add(current);
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  if (roots.size === 0) roots.add(process.cwd());
  return [...roots];
}

export function uploadDirectories() {
  return projectRoots().map((root) => path.join(root, "public", "uploads"));
}
