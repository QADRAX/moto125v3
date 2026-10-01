import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "../src/components/generic/atoms");

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out);
    else if (
      e.name.endsWith(".tsx") &&
      !e.name.includes(".test.") &&
      !e.name.includes(".stories.")
    )
      out.push(f);
  }
  return out;
}

for (const f of walk(root)) {
  let t = fs.readFileSync(f, "utf8");
  const o = t
    .replace(/\n\s*className,\n/g, "\n")
    .replace(/,\s*className(?=\s*[,}])/g, "")
    .replace(/,\s*className\s*\)/g, ")")
    .replace(/cn\(\s*className\s*\)/g, "cn()");
  if (o !== t) {
    fs.writeFileSync(f, o);
    console.log(path.relative(root, f));
  }
}
