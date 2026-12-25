import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const contentDir = join(root, 'lib', 'content');
const errors = [];
const fail = (file, line, reason) => errors.push(`${relative(root, file)}:${line}: ${reason}`);
const lineAt = (text, index) => text.slice(0, index).split('\n').length;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.ts') ? [path] : [];
  });
}

const contentFiles = walk(contentDir);
const texts = new Map(contentFiles.map((file) => [file, readFileSync(file, 'utf8')]));
const cvSourcePath = join(root, 'scripts', 'cv-source.md');
const scanTexts = new Map(texts);
if (existsSync(cvSourcePath)) scanTexts.set(cvSourcePath, readFileSync(cvSourcePath, 'utf8'));

const banned = [
  ['ms9580@srmist.edu.in', 'stale contact email'],
  ['linkedin.com/in/manas8114', 'stale LinkedIn URL'],
  ['manas.dev', 'unconfirmed domain'],
  ['ielts', 'excluded credential mention'],
  ['documented comparison baseline', 'invented comparison baseline phrase'],
  ['documented conditions', 'tautological documented-conditions phrase'],
];
const patterns = [
  [/\b(?:TODO|TBD|FIXME|XXX)(?:[_-][A-Za-z0-9]+)*\b|place[ _-]?holders?(?:[_-][A-Za-z0-9]+)*\b|\blorem(?:\s+ipsum)?\b/i, 'placeholder marker'],
  [/(?:\+91|0091|91|0)?[\s-]?[6-9]\d{4}[\s-]\d{5}\b/, 'phone-shaped value'],
  [/(?:\+91|0091|91|0)?[\s-]?[6-9]\d{4}\.\d{5}(?!\d)/, 'phone-shaped value'],
  [/\+91[\s-]?\(\d{5}\)[\s-]?\d{5}(?!\d)/, 'phone-shaped value'],
  [/(?<!\d)(?:91|0)[6-9]\d{9}(?!\d)/, 'phone-shaped value'],
  [/(?<!\d)\d{12}(?!\d)/, 'phone-shaped value'],
  [/(?:\+\d{1,3}[\s-]?)?(?:\(\d{3}\)|\d{3})[\s-]\d{3}[\s-]\d{4}\b|\b[6-9]\d{9}\b/, 'phone-shaped value'],
  [/\+\d{11,15}\b/, 'phone-shaped value'],
  [/\b(?:phone|mobile|whatsapp|telephone|tel\.?|contact|call)\b[^\d+]{0,24}\+?\d{7,15}\b/i, 'phone-shaped value in phone-like context'],
  [/\bRA\d{13}\b|\b\d{2}[A-Z]{3}\d{9,}\b/, 'registration-shaped value'],
];

const denylistPath = join(root, '.private-denylist.txt');
const denylist = existsSync(denylistPath)
  ? readFileSync(denylistPath, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#'))
  : [];

for (const [file, text] of scanTexts) {
  const lower = text.toLowerCase();
  for (const [needle, reason] of banned) {
    let index = lower.indexOf(needle);
    while (index !== -1) {
      fail(file, lineAt(text, index), reason);
      index = lower.indexOf(needle, index + needle.length);
    }
  }
  for (const [pattern, reason] of patterns) {
    for (const match of text.matchAll(new RegExp(pattern, 'gi'))) fail(file, lineAt(text, match.index), reason);
  }
  for (const value of denylist) {
    let index = lower.indexOf(value.toLowerCase());
    while (index !== -1) {
      fail(file, lineAt(text, index), 'private denylist match');
      index = lower.indexOf(value.toLowerCase(), index + value.length);
    }
  }
  const skillsStart = file === cvSourcePath ? text.search(/^## Skills\b/m) : -1;
  const afterSkills = skillsStart === -1 ? -1 : text.slice(skillsStart + 1).search(/^## /m);
  const skillsEnd = afterSkills === -1 ? text.length : skillsStart + 1 + afterSkills;
  for (const match of text.matchAll(/\b\d+(?:\.\d+)?\s*%/g)) {
    const lineStart = text.lastIndexOf('\n', match.index) + 1;
    const lineEnd = text.indexOf('\n', match.index);
    const line = text.slice(lineStart, lineEnd === -1 ? text.length : lineEnd);
    const inSkills = file.endsWith('skills.ts') || (skillsStart !== -1 && match.index > skillsStart && match.index < skillsEnd);
    const proficiencyContext = /\b(?:proficiency|expertise|competenc\w*|skills?)\b/i.test(line);
    const metricContext = /\bvalue\s*:/.test(line) || /\b(?:accuracy|precision|recall|f1|auc|error|loss|improv\w*|reduc\w*|increas\w*|decreas\w*|faster|speed-?up|coverage|success|failure|latency|throughput|utili[sz]ation|efficiency|benchmark|metric|score|rate|ratio|percentile|top|dataset|validation)\b/i.test(line);
    if (inSkills || proficiencyContext || !metricContext) {
      fail(file, lineAt(text, match.index), 'skill proficiency percentage is not allowed');
    }
  }
  for (const match of text.matchAll(/\b(?:proficiency|level)\s*[:=]/gi)) {
    fail(file, lineAt(text, match.index), 'skill proficiency or level field is not allowed');
  }
  if (file.endsWith('certificates.ts')) {
    for (const match of text.matchAll(/\bcredentialId\b/g)) {
      fail(file, lineAt(text, match.index), 'certificate credential ID is not allowed');
    }
  }
}

const seenSlugs = new Map();
for (const [file, text] of texts) {
  for (const match of text.matchAll(/\bslug:\s*'([^']+)'/g)) {
    if (seenSlugs.has(match[1])) fail(file, lineAt(text, match.index), `duplicate slug ${match[1]}`);
    else seenSlugs.set(match[1], file);
  }
}

const byName = (name) => texts.get(join(contentDir, name)) ?? '';

function blocksIn(fileName, sectionStart = 0, sectionEnd) {
  const text = byName(fileName);
  const end = sectionEnd ?? text.length;
  const section = text.slice(sectionStart, end);
  const starts = [...section.matchAll(/\bslug:\s*'([^']+)'/g)];
  return starts.map((match, i) => ({
    slug: match[1],
    block: section.slice(match.index, starts[i + 1]?.index ?? section.length),
    index: sectionStart + match.index,
    file: join(contentDir, fileName),
    text,
  }));
}

function isEmptyField(block, field) {
  return (
    new RegExp(`\\b${field}\\s*:\\s*(?:''|""|'\\s+'|"\\s+")`).test(block) ||
    new RegExp(`\\b${field}\\s*:\\s*\\[\\s*\\]`).test(block) ||
    new RegExp(`\\b${field}\\s*:\\s*\\[[^\\]]*(?:''|"")`).test(block)
  );
}

function checkBlocks(fileName, required, sectionStart = 0, sectionEnd) {
  const blocks = blocksIn(fileName, sectionStart, sectionEnd);
  for (const entry of blocks) {
    for (const field of required) {
      if (!new RegExp(`\\b${field}\\s*:`).test(entry.block)) {
        fail(entry.file, lineAt(entry.text, entry.index), `missing required field ${field} for ${entry.slug}`);
      } else if (field !== 'metrics' && isEmptyField(entry.block, field)) {
        fail(entry.file, lineAt(entry.text, entry.index), `empty required field ${field} for ${entry.slug}`);
      }
    }
  }
  return blocks;
}

const profileText = byName('profile.ts');
const profileFile = join(contentDir, 'profile.ts');
for (const field of ['name', 'headline', 'positioning', 'location', 'email', 'linkedinUrl', 'githubUrl', 'education', 'researchInterests']) {
  if (!new RegExp(`\\b${field}\\s*:`).test(profileText)) fail(profileFile, 1, `missing required field ${field}`);
  else if (isEmptyField(profileText, field)) fail(profileFile, 1, `empty required field ${field}`);
}
const lockedProfile = {
  email: 'manassharma8114@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/manas-sharma-516539407',
  githubUrl: 'https://github.com/Manas8114',
};
for (const [field, expected] of Object.entries(lockedProfile)) {
  const match = profileText.match(new RegExp(`\\b${field}\\s*:\\s*'([^']*)'`));
  if (!match || match[1] !== expected) fail(profileFile, 1, `locked ${field} value mismatch`);
}

const publications = checkBlocks('publications.ts', ['slug', 'title', 'venue', 'year', 'status', 'topics', 'methodology']);
if (publications.length !== 3) fail(join(contentDir, 'publications.ts'), 1, `expected 3 publications, found ${publications.length}`);

const projectsText = byName('projects.ts');
const projectsFile = join(contentDir, 'projects.ts');
const archiveStart = projectsText.indexOf('export const archiveProjects');
if (archiveStart === -1) fail(projectsFile, 1, 'archiveProjects export missing');
const featuredProjects = checkBlocks('projects.ts', ['slug', 'title', 'featured', 'summary', 'problem', 'approach', 'architecture', 'documentedResults', 'technologies', 'evidence', 'metrics'], 0, archiveStart === -1 ? projectsText.length : archiveStart);
if (featuredProjects.length !== 6) fail(projectsFile, 1, `expected 6 featured projects, found ${featuredProjects.length}`);
for (const entry of featuredProjects) {
  if (!/\bfeatured:\s*true\b/.test(entry.block) || /\bfeatured:\s*false\b/.test(entry.block)) {
    fail(entry.file, lineAt(entry.text, entry.index), `featured project ${entry.slug} must have featured: true`);
  }
}
const archiveProjects = archiveStart === -1 ? [] : checkBlocks('projects.ts', ['slug', 'featured', 'title', 'summary', 'technologies', 'repositoryUrl'], archiveStart);
if (archiveProjects.length !== 8) fail(projectsFile, 1, `expected 8 archive projects, found ${archiveProjects.length}`);
for (const entry of archiveProjects) {
  if (!/\bfeatured:\s*false\b/.test(entry.block) || /\bfeatured:\s*true\b/.test(entry.block)) {
    fail(entry.file, lineAt(entry.text, entry.index), `archive project ${entry.slug} must have featured: false`);
  }
  const repository = entry.block.match(/\brepositoryUrl:\s*'([^']*)'/);
  let repositoryOk = false;
  try {
    const url = new URL(repository?.[1] ?? '');
    repositoryOk = url.protocol === 'https:' && Boolean(url.hostname);
  } catch {
    repositoryOk = false;
  }
  if (!repositoryOk) {
    fail(entry.file, lineAt(entry.text, entry.index), `archive project ${entry.slug} must have a valid https repository URL`);
  }
}

const achievements = checkBlocks('achievements.ts', ['slug', 'title', 'kind', 'placement', 'description']);
if (achievements.length !== 6) fail(join(contentDir, 'achievements.ts'), 1, `expected 6 achievements, found ${achievements.length}`);
if (!achievements.some((entry) => /title:\s*'UCD Hackathon'/.test(entry.block) && /\bplacement:\s*'First Place'/.test(entry.block))) {
  fail(join(contentDir, 'achievements.ts'), 1, 'UCD Hackathon First Place achievement missing');
}
if (!achievements.some((entry) => /title:\s*'ITU Build-a-thon 5\.0'/.test(entry.block) && /\bplacement:\s*'First Place'/.test(entry.block))) {
  fail(join(contentDir, 'achievements.ts'), 1, 'ITU Build-a-thon 5.0 First Place achievement missing');
}

const skillCategories = checkBlocks('skills.ts', ['slug', 'title', 'items']);
for (const entry of skillCategories) {
  if (!/\bitem\(\s*'[^']+'/.test(entry.block)) fail(entry.file, lineAt(entry.text, entry.index), `skill category ${entry.slug} has no skill items`);
}

const certificates = checkBlocks('certificates.ts', ['slug', 'title', 'issuer', 'context']);
if (certificates.length !== 6) fail(join(contentDir, 'certificates.ts'), 1, `expected 6 certificates, found ${certificates.length}`);
for (const entry of certificates) {
  if (/\b(?:date|verifyUrl)\s*:\s*(?:''|""|'\s+'|"\s+")/.test(entry.block)) {
    fail(entry.file, lineAt(entry.text, entry.index), `empty optional field for ${entry.slug}`);
  }
}

const projectSlugs = new Set([...featuredProjects, ...archiveProjects].map((entry) => entry.slug));
const publicationSlugs = new Set(publications.map((entry) => entry.slug));
const achievementsText = byName('achievements.ts');
const achievementsFile = join(contentDir, 'achievements.ts');
for (const match of achievementsText.matchAll(/\brelatedProjectSlug:\s*'([^']+)'/g)) {
  if (!projectSlugs.has(match[1])) fail(achievementsFile, lineAt(achievementsText, match.index), 'unresolved related project slug');
}
for (const match of achievementsText.matchAll(/\brelatedPublicationSlug:\s*'([^']+)'/g)) {
  if (!publicationSlugs.has(match[1])) fail(achievementsFile, lineAt(achievementsText, match.index), 'unresolved related publication slug');
}
const skillsText = byName('skills.ts');
const skillsFile = join(contentDir, 'skills.ts');
for (const match of skillsText.matchAll(/\bitem\(\s*'([^']*)'\s*(?:,\s*\[([^\]]*)\])?\s*(?:,\s*\[([^\]]*)\])?\s*\)/g)) {
  if (!match[1].trim()) fail(skillsFile, lineAt(skillsText, match.index), 'empty skill item name');
  const groups = [[match[2], projectSlugs, 'project'], [match[3], publicationSlugs, 'publication']];
  for (const [raw, allowed, kind] of groups) {
    if (!raw) continue;
    for (const slugMatch of raw.matchAll(/'([^']+)'/g)) {
      if (!allowed.has(slugMatch[1])) fail(skillsFile, lineAt(skillsText, match.index), `unresolved related ${kind} slug`);
    }
  }
}

const requireMetric = (slug, value) => {
  const entry = featuredProjects.find((project) => project.slug === slug);
  const pattern = new RegExp(`\\bvalue:\\s*'${value.replace('.', '\\.')}'`);
  if (!entry || !pattern.test(entry.block)) {
    fail(projectsFile, entry ? lineAt(entry.text, entry.index) : 1, `documented metric ${value} missing for ${slug}`);
  }
};
requireMetric('bayesopt-cuda', '3.26');
requireMetric('bayesopt-cuda', '2.21');
requireMetric('astra', '11.4');
requireMetric('hate-speech-detection', '0.85');
const bayesOpt = featuredProjects.find((project) => project.slug === 'bayesopt-cuda');
if (bayesOpt) {
  const metric326 = [...bayesOpt.block.matchAll(/\{[^{}]*\}/g)]
    .map((match) => match[0])
    .find((object) => /\bvalue:\s*'3\.26'/.test(object)) ?? '';
  const checks = [
    [bayesOpt.block.includes('Tiled 16x16 RBF covariance kernel'), 'BayesOpt-CUDA tiled kernel label missing'],
    [/\bbaseline:\s*'PyTorch'/.test(metric326), 'BayesOpt-CUDA PyTorch baseline missing on 3.26 metric'],
    [/\bconditions:\s*'Kernel-level'/.test(metric326), 'BayesOpt-CUDA kernel-level scope missing on 3.26 metric'],
    [bayesOpt.block.includes('FP16 mixed-precision speed-up'), 'BayesOpt-CUDA FP16 claim missing'],
    [/\bhardware:\s*'RTX 5080 \/ Blackwell'/.test(bayesOpt.block), 'BayesOpt-CUDA hardware missing'],
    [(bayesOpt.block.match(/\bbaseline\s*:/g) ?? []).length === 1, 'BayesOpt-CUDA must document exactly one metric baseline'],
  ];
  for (const [ok, reason] of checks) if (!ok) fail(projectsFile, lineAt(bayesOpt.text, bayesOpt.index), reason);
}

const cudaStart = projectsText.indexOf('export const bayesOptCudaMeasurements');
const cudaObjects = cudaStart === -1 ? [] : [...projectsText.slice(cudaStart).matchAll(/\{[^{}]*\}/g)].map((match) => match[0]);
const expectedCudaMeasurements = [
  { id: 'kernel', scope: 'Kernel-level', measurement: 'Tiled 16x16 RBF covariance kernel speed-up', chartLabel: 'Kernel-level', value: 3.26, baseline: 'PyTorch', hardware: 'Not documented', conditions: 'Kernel-level scope; hardware not documented' },
  { id: 'fp16', scope: 'FP16 mixed precision', measurement: 'FP16 mixed-precision speed-up', chartLabel: 'FP16 mixed precision', value: 2.21, baseline: 'Not documented', hardware: 'RTX 5080 / Blackwell', conditions: 'FP16 mixed precision; baseline not documented' },
];
if (cudaObjects.length !== expectedCudaMeasurements.length) {
  fail(projectsFile, 1, `expected ${expectedCudaMeasurements.length} BayesOpt-CUDA measurements, found ${cudaObjects.length}`);
}
expectedCudaMeasurements.forEach((expected, index) => {
  const object = cudaObjects[index] ?? '';
  for (const [field, value] of Object.entries(expected)) {
    const expectedText = typeof value === 'number' ? `${field}: ${value},` : `${field}: '${value}',`;
    if (!object.includes(expectedText)) {
      fail(projectsFile, cudaStart === -1 ? 1 : lineAt(projectsText, cudaStart), `BayesOpt-CUDA ${expected.id} measurement ${field} must be ${value}`);
    }
  }
});

const explorerFile = join(root, 'components', 'interactive', 'CudaBenchmarkExplorer.tsx');
const explorerText = existsSync(explorerFile) ? readFileSync(explorerFile, 'utf8') : '';
const explorerChecks = [
  [explorerText.includes('bayesOptCudaMeasurements'), 'CUDA explorer must consume bayesOptCudaMeasurements from lib/content'],
  [explorerText.includes('tabIndex={0}'), 'CUDA table scroll region must be keyboard-focusable'],
  [explorerText.includes('role="region"'), 'CUDA table scroll region must use role region'],
  [explorerText.includes('aria-label="Documented BayesOpt-CUDA measurements (scrollable table)"'), 'CUDA table scroll region must be labelled'],
  [explorerText.includes('should not be read as a head-to-head comparison'), 'CUDA explorer must keep the two claims distinct from a head-to-head comparison'],
  [!explorerText.includes('3.26') && !explorerText.includes('2.21'), 'CUDA explorer must not hardcode documented speed-up values'],
  [!explorerText.includes('RTX 5080') && !explorerText.includes('PyTorch'), 'CUDA explorer must not hardcode documented hardware or baseline'],
];
for (const [ok, reason] of explorerChecks) if (!ok) fail(explorerFile, 1, reason);

// Notes: required fields, ISO dates, and links to real featured projects.
const notesFile = join(contentDir, 'notes.ts');
const notes = checkBlocks('notes.ts', ['slug', 'title', 'cardTitle', 'summary', 'date', 'topics', 'relatedProjectSlugs', 'sections', 'notClaimed']);
if (notes.length < 3) fail(notesFile, 1, `expected at least 3 notes, found ${notes.length}`);
const featuredSlugs = new Set(featuredProjects.map((entry) => entry.slug));
for (const entry of notes) {
  const dateMatch = entry.block.match(/\bdate:\s*'([^']*)'/);
  const dateOk =
    dateMatch &&
    /^\d{4}-\d{2}-\d{2}$/.test(dateMatch[1]) &&
    !Number.isNaN(Date.parse(`${dateMatch[1]}T00:00:00Z`));
  if (!dateOk) fail(entry.file, lineAt(entry.text, entry.index), `note ${entry.slug} must have an ISO date (yyyy-mm-dd)`);
  const relatedMatch = entry.block.match(/\brelatedProjectSlugs:\s*\[([^\]]*)\]/);
  const related = relatedMatch ? [...relatedMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : [];
  if (related.length === 0) fail(entry.file, lineAt(entry.text, entry.index), `note ${entry.slug} must link at least one featured project`);
  for (const slug of related) {
    if (!featuredSlugs.has(slug)) fail(entry.file, lineAt(entry.text, entry.index), `note ${entry.slug} references unknown featured project ${slug}`);
  }
  if (!/\bnotClaimed:\s*\[[\s\S]*?\]/.test(entry.block)) fail(entry.file, lineAt(entry.text, entry.index), `note ${entry.slug} must list what it does not claim`);
}

// Outbound proof links: repositories, demos, paper URLs, and DOIs.
for (const entry of [...publications, ...featuredProjects, ...archiveProjects]) {
  for (const field of ['repositoryUrl', 'demoUrl', 'url']) {
    const match = entry.block.match(new RegExp(`\\b${field}\\s*:\\s*'([^']*)'`));
    if (!match) continue;
    let ok = false;
    try {
      const url = new URL(match[1]);
      ok = url.protocol === 'https:' && Boolean(url.hostname);
    } catch {}
    if (!ok) fail(entry.file, lineAt(entry.text, entry.index), `${entry.slug} ${field} must be an https URL`);
  }
  const doiMatch = entry.block.match(/\bdoi:\s*'([^']*)'/);
  if (doiMatch && !/^(?:https:\/\/\S+|10\.\d{4,9}\/\S+)$/.test(doiMatch[1])) {
    fail(entry.file, lineAt(entry.text, entry.index), `${entry.slug} doi must be a DOI (10.xxxx/...) or https URL`);
  }
}

if (errors.length > 0) {
  console.error(`Content validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}
console.log(`Content validation passed: ${scanTexts.size} scanned files, ${seenSlugs.size} unique slugs.`);
