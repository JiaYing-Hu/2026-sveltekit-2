<script>
	let { project } = $props();

	const showYear = $derived(project.category === 'Mountain');
	const hasImage = $derived(Boolean(project.coverImage));
</script>

<article class="project-card">
	<div
		class="cover"
		class:has-image={hasImage}
		style={`--cover-tone: ${project.coverTone};`}
		role="img"
		aria-label={`Cover for ${project.title}`}
	>
		{#if project.coverImage}
			<img class="cover-bg" src={project.coverImage} alt="" loading="lazy" aria-hidden="true" />
			<img class="cover-media" src={project.coverImage} alt="" loading="lazy" />
		{/if}
	</div>
	<p class="caption">
		{project.title}
		{#if showYear}
			<span>/ {project.year}</span>
		{/if}
	</p>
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
		overflow: hidden;
		position: relative;
		background:
			radial-gradient(circle at 20% 20%, rgb(255 255 255 / 0.42), transparent 34%),
			linear-gradient(168deg, var(--cover-tone), color-mix(in srgb, var(--cover-tone) 62%, #adc0b1));
		transition: var(--transition-transform);
	}

	.cover-bg,
	.cover-media {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.cover-bg {
		object-fit: cover;
		transform: scale(1.08);
		filter: blur(16px) saturate(0.86);
		opacity: 0.64;
	}

	.cover-media {
		object-fit: cover;
		display: block;
		z-index: 1;
	}

	.cover.has-image .cover-media {
		object-fit: contain;
		padding-inline: var(--space-1);
		padding-block: var(--space-1);
	}

	.cover.has-image {
		background: var(--color-surface-muted);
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
