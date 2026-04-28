<script>
	import polimi from "$lib/assets/polimi.png";
</script>

<footer class="safe-area">
	<img src={polimi} alt="Politecnico di Milano" />
</footer>

<style>
	footer {
		padding-block: var(--space-2) var(--space-4);

		display: flex;
		justify-content: center;
		align-items: center;
	}

	img {
		height: clamp(1.5rem, 3.2vw, 2rem);
		width: auto;
		opacity: 0.92;
		filter: brightness(0) saturate(100%);
	}
</style>