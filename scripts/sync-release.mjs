#!/usr/bin/env node
// Runs before `astro dev` and `astro build` (npm predev/prebuild). It downloads README.md of the
// latest peqa-workflows release and writes the docs pages and the landing data. Any failure
// stops the build: the site never falls back to stale or invented content.
import { execFileSync } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGithub } from './lib/github.mjs';
import { buildSite } from './lib/readme.mjs';

const REPO = 'peqa-ai/peqa-workflows';
const EDIT_URL = `https://github.com/${REPO}/edit/main/README.md`;

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS_DIR = join(root, 'src/content/docs/docs');
const DATA_FILE = join(root, 'src/generated/release.json');

async function published() {
	const github = createGithub({ token: process.env.GITHUB_TOKEN || process.env.GH_TOKEN });
	const release = await github.latestRelease(REPO);
	const [readme, paths] = await Promise.all([github.readme(REPO, release.tag), github.paths(REPO, release.tag)]);

	return { readme, paths, release };
}

// CI reads tracked blobs from the plugin checkout without executing any plugin code.
function candidate(cwd) {
	const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' });
	const readme = git('show', 'HEAD:README.md');
	const tag = 'v' + JSON.parse(git('show', 'HEAD:plugin.json')).version;
	const paths = new Map(git('ls-tree', '-rt', '--format=%(path)%x09%(objecttype)', 'HEAD')
		.trim().split('\n').map((line) => line.split('\t')));
	const release = {
		tag, name: tag, candidate: true, publishedAt: git('show', '-s', '--format=%cI', 'HEAD').trim(),
		url: `https://github.com/${REPO}/releases/tag/${tag}`,
	};
	return { readme, paths, release };
}

async function main() {
	const preview = process.argv[2] === '--candidate';
	if (preview && !process.argv[3]) throw new Error('Falta la ruta del checkout del plugin.');
	const { readme, paths, release } = preview ? candidate(process.argv[3]) : await published();
	const site = buildSite({ readme, release, repo: REPO, paths, editUrl: EDIT_URL, introLabel: 'Introducción' });

	const declared = [...paths.keys()].filter((name) => /^skills\/[^/]+\/SKILL\.md$/.test(name))
		.map((name) => name.split('/')[1]).sort();
	const listed = site.data.skills.map((skill) => skill.name).sort();
	if (JSON.stringify(declared) !== JSON.stringify(listed)) {
		throw new Error(`La tabla de skills (${listed}) difiere del paquete (${declared}).`);
	}

	// Everything is computed before touching the disk, so a failure leaves no half-written pages.
	await rm(DOCS_DIR, { recursive: true, force: true });
	await mkdir(DOCS_DIR, { recursive: true });
	await Promise.all(site.pages.map((page) => writeFile(join(DOCS_DIR, page.file), page.content)));
	await mkdir(dirname(DATA_FILE), { recursive: true });
	await writeFile(DATA_FILE, `${JSON.stringify(site.data, null, '\t')}\n`);

	for (const warning of site.warnings) console.warn(`sync-release: aviso: ${warning}`);
	console.log(
		`sync-release: ${REPO}@${release.tag} (${release.publishedAt}): ${site.pages.length} páginas, ` +
			`${site.data.skills.length} skills, comandos de Claude Code y Codex.`,
	);
}

main().catch((error) => {
	console.error(`sync-release: error: ${error.message}`);
	process.exitCode = 1;
});
