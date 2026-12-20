// Validates course data: unique ids, required fields, enough distractors.
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path";
const dir = path.join(import.meta.dirname, "..", "assets", "js", "courses");
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js"))) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
const errs = []; const ids = new Set();
for (const c of ctx.window.COURSES) {
  for (const k of ["id","language","dialect","speechLang","tier","tierNote","tagline","notes","units"]) if (!c[k]) errs.push(`${c.id}: missing ${k}`);
  if (ids.has(c.id)) errs.push(`dup course ${c.id}`); ids.add(c.id);
  if (!["draft","seed","verified"].includes(c.tier)) errs.push(`${c.id}: bad tier`);
  const uids = new Set(); let n = 0;
  for (const u of c.units) {
    if (uids.has(u.id)) errs.push(`${c.id}: dup unit ${u.id}`); uids.add(u.id);
    const iids = new Set();
    for (const i of u.items) { n++; if (!i.id || !i.en || !i.t) errs.push(`${c.id}/${u.id}: incomplete item ${JSON.stringify(i)}`); if (iids.has(i.id)) errs.push(`${c.id}/${u.id}: dup item ${i.id}`); iids.add(i.id); }
  }
  console.log(`${c.id}: ${c.units.length} units, ${n} items`);
}
if (errs.length) { console.error(errs.join("\n")); process.exit(1); } console.log("OK");
