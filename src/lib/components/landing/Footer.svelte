<script>
	import polimi from "$lib/assets/polimi.png";
</script>

<footer class="safe-area">
	<p class="disclaimer">
		Images are collected for study and inspiration.
		<br />
		If any belong elsewhere, they will be gently removed.
	</p>
	<img src={polimi} alt="Politecnico di Milano" />
</footer>

<style>
	footer {
		padding-block: var(--space-3) var(--space-6);

		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: var(--space-3);
		text-align: center;
	}

	img {
		height: clamp(1.5rem, 3.2vw, 2rem);
		width: auto;
		opacity: 0.92;
		filter: brightness(0) saturate(100%);
	}

	.disclaimer {
		margin: 0;
		font-family: var(--font-secondary);
		font-size: 0.75rem;
		line-height: 1.55;
		letter-spacing: 0.01em;
		color: color-mix(in srgb, var(--color-text-muted) 80%, white);
		opacity: 0.72;
		max-width: 24rem;
	}
</style>