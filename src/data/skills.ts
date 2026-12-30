// Text for the landing. Short examples can replace multi-part prompts from the README.
type SkillCopy = { summary: string; example?: string };

export const skillCopy: Record<'es' | 'en', Record<string, SkillCopy>> = {
	es: {
		'audita-entorno': {
			summary: 'Distingue qué herramientas tienes, cuáles se cargan y cuáles usas. Propone cambios reversibles para reducir el consumo.',
			example: 'Investiga por qué agoto mi cuota sin cambiar nada',
		},
		'lenguaje-claro-formal-es': {
			summary: 'Aclara documentos formales en español sin alterar cifras, compromisos ni condiciones.',
			example: 'Revisa esta cotización antes de enviarla al cliente',
		},
		estandares: {
			summary: 'Convierte las convenciones y los comentarios de revisión en reglas de código que el equipo puede comprobar.',
			example: 'Extrae reglas de los comentarios de este PR',
		},
		dirige: {
			summary: 'Resuelve cambios pequeños directamente. Coordina agentes cuando conviene dividir el trabajo y verifica el resultado.',
		},
		idea: { summary: 'Cuestiona una idea o un plan, en tres rondas como máximo.' },
		'ui-design': { summary: 'Diseña interfaces desde los tokens y componentes de tu proyecto. Opus y Codex puntúan el resultado.' },
		revisa: { summary: 'Revisa pruebas, seguridad e impacto de forma independiente. Tú eliges el modelo y la profundidad.', example: 'Busca fallos importantes antes de cerrar este PR' },
		'memoria-guardar': { summary: 'Guarda en un PR las notas del proyecto que apruebas una a una.' },
		'memoria-extraer': { summary: 'Recupera las notas guardadas, todas o por tema, sin modificarlas.' },
	},
	en: {
		'audita-entorno': {
			summary: 'Distinguishes installed tools from those loaded and used. Suggests reversible ways to reduce usage.',
			example: 'Investigate my quota usage without changing anything',
		},
		'lenguaje-claro-formal-es': {
			summary: 'Clarifies formal Spanish documents while preserving figures, commitments and terms.',
			example: 'Review this Spanish quote before I send it',
		},
		estandares: {
			summary: 'Turns project conventions and review feedback into coding rules your team can check.',
			example: 'Extract coding rules from the comments on this PR',
		},
		dirige: {
			summary: 'Handles small changes directly, coordinates agents when tasks can be split and verifies the result.',
			example: 'Implement this change and coordinate the agents',
		},
		idea: {
			summary: 'Challenges an idea or a plan, in three rounds at most.',
			example: 'Challenge this idea, from the implementation side too',
		},
		'ui-design': {
			summary: "Designs interfaces from your project's tokens and components. Opus and Codex score the result.",
			example: 'Design the pricing page with the components we already have',
		},
		revisa: {
			summary: 'Independently checks tests, security and impact. You choose the model and review depth.',
			example: 'Look for material bugs before closing this PR',
		},
		'memoria-guardar': {
			summary: 'Saves the project notes you approve, one by one, in a PR.',
			example: 'Save how we deploy this service',
		},
		'memoria-extraer': {
			summary: "Retrieves the saved notes, all of them or by topic, without changing them.",
			example: 'Retrieve what we know about DevOps in this project',
		},
	},
};
