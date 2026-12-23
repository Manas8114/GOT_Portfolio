import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "scripts", "cv-source.md");
const output = join(root, "public", "Manas_Sharma_CV.pdf");

function available(command) {
  return !spawnSync(command, ["--version"], { encoding: "utf8" }).error;
}

for (const command of ["pandoc", "xelatex"]) {
  if (!available(command)) {
    console.error(`Cannot generate CV: ${command} is missing or not on PATH.`);
    process.exit(1);
  }
}

// The pdftotext exclusion scan is a required gate. CV_ALLOW_UNSCANNED_CV=1 is
// the explicit override for generating without it when pdftotext is unavailable.
const allowUnscannedCv = process.env.CV_ALLOW_UNSCANNED_CV === "1";
if (!available("pdftotext") && !allowUnscannedCv) {
  console.error(
    "Cannot generate CV: pdftotext is missing or not on PATH, so the exclusion scan cannot run. Install Poppler, or set CV_ALLOW_UNSCANNED_CV=1 to explicitly generate without the scan.",
  );
  process.exit(1);
}

if (!existsSync(source)) {
  console.error("Cannot generate CV: scripts/cv-source.md is missing.");
  process.exit(1);
}

mkdirSync(dirname(output), { recursive: true });
const build = spawnSync(
  "pandoc",
  [source, "--pdf-engine=xelatex", "-o", output],
  { encoding: "utf8" },
);
if (build.status !== 0) {
  console.error("Pandoc/XeLaTeX failed to generate the CV.");
  if (build.stderr) console.error(build.stderr.trim());
  process.exit(build.status ?? 1);
}
console.log("Generated public/Manas_Sharma_CV.pdf");

if (!available("pdftotext")) {
  // Only reachable with CV_ALLOW_UNSCANNED_CV=1; otherwise the gate above exits.
  console.warn("pdftotext is unavailable; skipped extracted-text scan because CV_ALLOW_UNSCANNED_CV=1 is set.");
  process.exit(0);
}

const extracted = spawnSync("pdftotext", [output, "-"], { encoding: "utf8" });
if (extracted.status !== 0) {
  console.error("pdftotext failed; the generated CV was not scanned.");
  process.exit(extracted.status ?? 1);
}

const text = extracted.stdout;
const withoutApprovedContacts = text
  .replaceAll("manassharma8114@gmail.com", "")
  .replaceAll("linkedin.com/in/manas-sharma-516539407", "")
  .replaceAll("github.com/Manas8114", "");
const checks = [
  ["IELTS", /\bIELTS\b/i],
  ["registration number", /\bregistration\s+(number|no\.?|#)/i],
  ["references", /\breferences?\b/i],
  ["phone label", /\b(phone|mobile|telephone)\b/i],
  ["phone-like number", /(?:\+\d{1,3}[\s().-]*)?(?:\(?\d{3,5}\)?[\s.-]){2,}\d{3,}|(?<!\d)(?:\+\d{7,15}|\d{10,15})(?!\d)/],
  ["placeholder text", /\b(lorem ipsum|placeholder|TODO|TBD)\b/i],
  ["unverified domain", /manas\.dev/i],
  ["skill proficiency", /\bproficiency\b/i],
  ["skill proficiency percentage", /\b[A-Za-z][A-Za-z0-9+#.-]*(?:\s+[A-Za-z][A-Za-z0-9+#.-]*)?\s*(?::|[-–—])?\s*\d{1,3}(?:\.\d+)?\s*%|\d{1,3}(?:\.\d+)?\s*%\s+(?:proficiency|proficient)\b/i],
];
const failures = checks
  .filter(([, pattern]) => pattern.test(withoutApprovedContacts))
  .map(([label]) => label);

const emails = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? [];
if (emails.some((email) => email.toLowerCase() !== "manassharma8114@gmail.com")) {
  failures.push("unapproved email address");
}
const domains = withoutApprovedContacts.match(/\b(?:[a-z0-9-]+\.)+(?:com|dev|io|net|org)\b/gi) ?? [];
if (domains.length) failures.push("unapproved web domain");

if (failures.length) {
  console.error(`CV scan failed; excluded material found in categories: ${failures.join(", ")}.`);
  process.exit(1);
}
console.log("pdftotext scan passed: no excluded material found.");
