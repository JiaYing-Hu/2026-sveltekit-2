const modules = import.meta.glob('/src/lib/content/projects/*.md', { eager: true });

/**
 * @typedef {object} ProjectModule
 * @property {{ slug?: string; title?: string; year?: number; order?: number; coverTone?: string }} [metadata]
 */

export function getProjects() {
	return Object.entries(modules)
		.map(([path, module]) => {
			const typedModule = /** @type {ProjectModule} */ (module);
			const metadata = typedModule.metadata ?? {};
			const slugFromPath = path.split('/').pop()?.replace('.md', '') ?? '';

			return {
				slug: metadata.slug ?? slugFromPath,
				title: metadata.title ?? 'Untitled Project',
				year: Number(metadata.year ?? 0),
				order: Number(metadata.order ?? 999),
				coverTone: metadata.coverTone ?? '#ecefe9'
			};
		})
		.sort((a, b) => {
			if (a.year !== b.year) return b.year - a.year;
			return a.order - b.order;
		});
}
