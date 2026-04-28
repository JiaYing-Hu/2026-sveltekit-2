<script>
	let { currentPage = 1, totalPages = 1, onChange } = $props();

	const prevDisabled = $derived(currentPage <= 1);
	const nextDisabled = $derived(currentPage >= totalPages);
</script>

<nav class="pagination" aria-label="Pagination">
	<button type="button" onclick={() => onChange?.(currentPage - 1)} disabled={prevDisabled} aria-label="Previous page">
		&#8592;
	</button>
	<p>{currentPage} / {totalPages}</p>
	<button type="button" onclick={() => onChange?.(currentPage + 1)} disabled={nextDisabled} aria-label="Next page">
		&#8594;
	</button>
</nav>

<style>
	.pagination {
		width: fit-content;
		height: var(--pager-height);
		margin-inline: auto;
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding-inline: var(--space-2);
		border-radius: var(--radius-control);
		background: var(--color-surface-muted);
	}

	button {
		inline-size: calc(var(--pager-height) - 0.25rem);
		block-size: calc(var(--pager-height) - 0.25rem);
		border: 0;
		border-radius: var(--radius-pill);
		background: transparent;
		color: var(--color-text-secondary);
		cursor: pointer;
		transition: var(--transition-color);
	}

	button:hover:not(:disabled) {
		background: var(--color-surface);
		color: var(--color-text-primary);
	}

	button:disabled {
		opacity: 0.45;
		cursor: not-allowed;
	}

	button:focus-visible {
		outline: 2px solid var(--color-focus-ring);
		outline-offset: 2px;
	}

	p {
		margin: 0;
		min-width: 2.75rem;
		text-align: center;
		font-family: var(--font-secondary);
		font-size: var(--text-caption);
		font-weight: var(--weight-medium);
		color: var(--color-text-secondary);
	}
</style>
