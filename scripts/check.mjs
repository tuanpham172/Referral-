import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(repositoryRoot, 'dist');
const sourceRoot = path.join(repositoryRoot, 'src');
const failures = [];

const sandbox = { window: {} };
vm.runInNewContext(await readFile(path.join(outputRoot, 'content-data.js'), 'utf8'), sandbox);
const guide = sandbox.window.GUIDE;
const sourcePages = new Set((await readdir(path.join(sourceRoot, 'content'))).filter((file) => file.endsWith('.md')));
const sectionFiles = new Set(guide.sections.map((section) => section.file));

if (guide.sections.length !== 17) failures.push(`Expected 17 sections, got ${guide.sections.length}`);
if (sourcePages.size !== sectionFiles.size) failures.push('Source page count does not match manifest');

for (const section of guide.sections) {
  if (!sourcePages.has(section.file)) failures.push(`Missing source page: ${section.file}`);
  const heading = section.md.match(/^#\s+(.+)$/m)?.[1];
  if (heading !== section.title) failures.push(`H1 mismatch: ${section.file}`);
  if (/<!--|TBD:|\{\{|\{slug\}|\{feature\}/.test(section.md)) failures.push(`Unresolved authoring token: ${section.file}`);

  for (const match of section.md.matchAll(/\]\((\.\/[^)]+\.md)\)/g)) {
    const target = match[1].replace(/^\.\//, '');
    if (!sectionFiles.has(target)) failures.push(`Broken link: ${section.file} -> ${target}`);
  }

  for (const match of section.md.matchAll(/!\[[^\]]*\]\((assets\/[^)]+)\)/g)) {
    if (!existsSync(path.join(outputRoot, match[1]))) failures.push(`Missing image: ${match[1]}`);
  }
}

const html = await readFile(path.join(outputRoot, 'index.html'), 'utf8');
const appSource = await readFile(path.join(outputRoot, 'app.js'), 'utf8');
const styles = await readFile(path.join(outputRoot, 'styles.css'), 'utf8');

if (!html.includes('./content-data.js') || !html.includes('./app.js') || !html.includes('./styles.css')) {
  failures.push('index.html does not reference all build assets');
}
if (/<script[^>]+src=["']https?:/i.test(html) || /@import\s+url\(["']?https?:/i.test(styles)) {
  failures.push('External runtime dependency detected');
}

try {
  new Function(appSource);
} catch (error) {
  failures.push(`app.js syntax error: ${error.message}`);
}

if (failures.length > 0) {
  console.error(`CHECK_FAILED count=${failures.length}`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`CHECK_OK sections=${guide.sections.length} pages=${sourcePages.size} brokenLinks=0 missingImages=0 externalDeps=0`);
}
