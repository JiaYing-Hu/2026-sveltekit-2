<script>
	let { project } = $props();
</script>

<article class="project-card">
	<div class="cover" style={`--cover-tone: ${project.coverTone};`} role="img" aria-label={`Cover for ${project.title}`}></div>
	<p class="caption">{project.title} <span>/ {project.year}</span></p>
</article>

<style>
	.project-card {
		display: grid;
		gap: var(--card-caption-gap);
	}

	.cover {
		aspect-ratio: var(--project-card-ratio);
		min-height: var(--project-card-min-height);
		border-radius: var(--radius-card);
		background:
			radial-gradient(circle at 20% 20%, rgb(255 255 255 / 0.32), transparent 40%),
			linear-gradient(155deg, var(--cover-tone), color-mix(in srgb, var(--cover-tone) 82%, #d8ddd5));
	}

	.caption {
		margin: 0;
		font-family: var(--font-secondary);
		font-size: var(--text-caption);
		font-weight: var(--weight-medium);
		line-height: var(--leading-normal);
		color: var(--color-text-secondary);
	}

	.caption span {
		color: var(--color-text-muted);
	}
</style>
