// The published README owns membership and order. Only presentation can fall back.
export function catalog({ release, skills }) {
	const names = skills.map(({ name }) => name);
	if (!/^v\d+\.\d+\.\d+$/.test(release.tag) || !names.length || names.length > 200 ||
		names.some((name) => typeof name !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 80) ||
		new Set(names).size !== names.length) {
		throw new Error('La versión o la lista de skills del catálogo es inválida.');
	}
	return { schema: 1, tag: release.tag, skills: names };
}

export function presentSkill(skill, lang, copy, figures) {
	const { name } = skill;
	const entry = Object.hasOwn(copy, name) ? copy[name] : undefined;
	const illustrated = Object.hasOwn(figures, name);
	const english = lang === 'en';
	const example = entry?.example || (!english && skill.example);
	if (!entry?.summary || !illustrated || !example) {
		console.warn(`Presentación predeterminada para ${name} (${lang}). Revisa skills.ts y skill-figures.mjs.`);
	}
	return {
		name,
		summary: entry?.summary || (english
			? 'Available in this release for Codex and Claude Code.'
			: 'Disponible en esta versión para Codex y Claude Code.'),
		example: example || (english ? `Show me how to use ${name}` : `Muéstrame cómo usar ${name}`),
	};
}
