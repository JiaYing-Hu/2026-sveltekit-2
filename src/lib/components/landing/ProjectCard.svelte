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
		border: 1px solid color-mix(in srgb, var(--color-border-subtle) 72%, transparent);
		box-shadow: 0 18px 48px rgb(22 32 26 / 0.08);
		background:
			radial-gradient(circle at 20% 20%, rgb(255 255 255 / 0.42), transparent 34%),
			linear-gradient(168deg, var(--cover-tone), color-mix(in srgb, var(--cover-tone) 62%, #adc0b1));
		transition: var(--transition-transform);
	}

	.project-card:hover .cover {
		transform: translateY(-4px) scale(1.01);
		filter: saturate(1.05);
	}

	.caption {
		margin: 0;
		font-family: var(--font-secondary);
		font-size: var(--text-caption);
		font-weight: var(--weight-medium);
		line-height: var(--leading-normal);
		letter-spacing: 0.02em;
		color: var(--color-text-secondary);
	}

	.caption span {
		color: var(--color-text-muted);
	}
</style>
