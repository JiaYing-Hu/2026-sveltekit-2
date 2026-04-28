<script>
	let { years = [], activeYear, onSelect } = $props();
</script>

<section class="year-filter" aria-label="Project year filter">
	{#each years as year}
		<button
			type="button"
			class:active={year === activeYear}
			onclick={() => onSelect?.(year)}
			aria-pressed={year === activeYear}
		>
			{year}
		</button>
	{/each}
</section>

<style>
	.year-filter {
		display: flex;
		align-items: center;
		gap: var(--chip-gap);
	}

	button {
		height: var(--chip-height);
		padding: var(--chip-pad-block) var(--chip-pad-inline);
		border: 1px solid transparent;
		border-radius: var(--radius-chip);
		background: var(--color-chip-idle-bg);
		color: var(--color-chip-idle-text);
		font-family: var(--font-secondary);
		font-size: var(--text-chip);
		font-weight: var(--weight-medium);
		line-height: var(--leading-tight);
		letter-spacing: var(--tracking-wide);
		cursor: pointer;
		transition: var(--transition-color), var(--transition-transform);
		text-transform: uppercase;
	}

	button:hover {
		background: var(--color-filter-hover);
		transform: translateY(-1px);
	}

	button.active {
		background: var(--color-filter-selected);
		border-color: color-mix(in srgb, var(--color-chip-active-bg) 70%, transparent);
		color: var(--color-chip-active-text);
	}

	button:focus-visible {
		outline: 2px solid var(--color-focus-ring);
		outline-offset: 2px;
	}
</style>
