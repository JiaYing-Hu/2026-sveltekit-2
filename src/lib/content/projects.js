const modules = import.meta.glob('/src/lib/content/projects/*.md', { eager: true });

/**
 * @typedef {object} ProjectModule
 * @property {{ slug?: string; title?: string; year?: number; order?: number; coverTone?: string; category?: string; coverImage?: string }} [metadata]
 */

/** @param {string} title */
function inferCategory(title) {
	const normalized = title.toLowerCase();

	if (normalized.includes('river') || normalized.includes('lake') || normalized.includes('tide') || normalized.includes('fjord')) {
		return 'Water';
	}

	if (normalized.includes('arctic') || normalized.includes('dune') || normalized.includes('stone') || normalized.includes('mountain')) {
		return 'Mountain';
	}

	return 'Forest';
}

/** @param {string} value */
function normalizeCategory(value) {
	const normalized = value.trim().toLowerCase();

	if (normalized === 'forest') return 'Forest';
	if (normalized === 'water') return 'Water';
	if (normalized === 'mountain') return 'Mountain';

	return 'Forest';
}

export function getProjects() {
	return Object.entries(modules)
		.map(([path, module]) => {
			const typedModule = /** @type {ProjectModule} */ (module);
			const metadata = typedModule.metadata ?? {};
			const slugFromPath = path.split('/').pop()?.replace('.md', '') ?? '';
			const title = metadata.title ?? 'Untitled Project';
			const rawCategory = metadata.category ?? inferCategory(title);
			const category = normalizeCategory(String(rawCategory));

			return {
				slug: metadata.slug ?? slugFromPath,
				title,
				year: Number(metadata.year ?? 0),
				order: Number(metadata.order ?? 999),
				coverTone: metadata.coverTone ?? '#ecefe9',
				coverImage: metadata.coverImage ?? '',
				category
			};
		})
		.sort((a, b) => {
			if (a.year !== b.year) return b.year - a.year;
			return a.order - b.order;
		});
}
