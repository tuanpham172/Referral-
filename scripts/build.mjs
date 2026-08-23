import { createHash } from 'node:crypto';
import { copyFile, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(repositoryRoot, 'src');
const outputRoot = path.join(repositoryRoot, 'dist');

function stripAuthoringComments(markdown) {
  return markdown.replace(/<!--[\s\S]*?-->/g, '').trim();
}

function rewriteAssetPaths(markdown) {
  return markdown.replace(/\]\(images\//g, '](assets/');
}

export async function build() {
  const manifest = JSON.parse(await readFile(path.join(sourceRoot, 'content-manifest.json'), 'utf8'));
  const seenSlugs = new Set();
  const seenFiles = new Set();

  if (!Array.isArray(manifest.sections) || manifest.sections.length === 0) {
    throw new Error('content-manifest.json không có section');
  }

  const sections = [];
  for (const section of manifest.sections) {
    if (seenSlugs.has(section.slug)) throw new Error(`Slug bị trùng: ${section.slug}`);
    if (seenFiles.has(section.file)) throw new Error(`File bị trùng: ${section.file}`);
    seenSlugs.add(section.slug);
    seenFiles.add(section.file);

    const sourcePath = path.join(sourceRoot, 'content', section.file);
    const rawMarkdown = await readFile(sourcePath, 'utf8');
    const markdown = rewriteAssetPaths(stripAuthoringComments(rawMarkdown));
    const heading = markdown.match(/^#\s+(.+)$/m)?.[1];

    if (heading !== section.title) {
      throw new Error(`H1 không khớp manifest: ${section.file}`);
    }

    sections.push({ ...section, md: markdown });
  }

  const guide = {
    product: manifest.product,
    scope: manifest.scope,
    audience: manifest.audience,
    updated: manifest.updated,
    sections
  };

  await rm(outputRoot, { recursive: true, force: true });
  await mkdir(path.join(outputRoot, 'assets'), { recursive: true });
  await copyFile(path.join(sourceRoot, 'index.html'), path.join(outputRoot, 'index.html'));
  await copyFile(path.join(sourceRoot, 'styles.css'), path.join(outputRoot, 'styles.css'));
  await copyFile(path.join(sourceRoot, 'app.js'), path.join(outputRoot, 'app.js'));
  await cp(path.join(sourceRoot, 'assets'), path.join(outputRoot, 'assets'), { recursive: true });

  const serializedGuide = JSON.stringify(guide, null, 2).replace(/</g, '\\u003c');
  await writeFile(path.join(outputRoot, 'content-data.js'), `window.GUIDE = ${serializedGuide};\n`, 'utf8');

  const digest = createHash('sha256').update(serializedGuide).digest('hex').slice(0, 12);
  await writeFile(
    path.join(outputRoot, 'build-info.json'),
    `${JSON.stringify({ updated: manifest.updated, sections: sections.length, digest }, null, 2)}\n`,
    'utf8'
  );

  console.log(`BUILD_OK sections=${sections.length} digest=${digest} output=dist/`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  build().catch((error) => {
    console.error(`BUILD_FAILED ${error.message}`);
    process.exitCode = 1;
  });
}
