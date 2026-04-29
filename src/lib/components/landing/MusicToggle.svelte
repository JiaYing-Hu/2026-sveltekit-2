<script>
	/** @type {HTMLAudioElement | undefined} */
	let audioEl;
	let isPlaying = $state(false);
	let hasStarted = $state(false);

	const icon = $derived(isPlaying ? '🎵' : hasStarted ? '🔇' : '🎵');

	async function toggleAudio() {
		if (!audioEl) return;

		if (isPlaying) {
			audioEl.pause();
			audioEl.muted = true;
			isPlaying = false;
			hasStarted = true;
			return;
		}

		audioEl.muted = false;

		try {
			await audioEl.play();
			isPlaying = true;
			hasStarted = true;
		} catch {
			isPlaying = false;
		}
	}
</script>

<button
	type="button"
	class="music-toggle"
	class:playing={isPlaying}
	onclick={toggleAudio}
	aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
>
	<span class="icon" aria-hidden="true">{icon}</span>
</button>

<audio
	bind:this={audioEl}
	src="/audio/ambient.mp3"
	loop
	muted
	preload="metadata"
></audio>

<style>
	.music-toggle {
		position: fixed;
		top: max(var(--space-4), calc(var(--page-pad-block-start) - var(--space-2)));
		right: var(--page-pad-inline);
		z-index: 20;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-1) var(--space-2);
		border: 0;
		border-radius: var(--radius-pill);
		background: transparent;
		color: var(--color-text-secondary);
		opacity: 0.35;
		cursor: pointer;
		transition: color 0.3s ease, opacity 0.3s ease;
	}

	.music-toggle:hover {
		opacity: 0.55;
		color: var(--color-text-primary);
	}

	.music-toggle.playing {
		opacity: 0.92;
		color: #6c8650;
	}

	.music-toggle:focus-visible {
		outline: 2px solid var(--color-focus-ring);
		outline-offset: 2px;
	}

	.icon {
		font-size: 1rem;
		line-height: 1;
	}

	@media (max-width: 48rem) {
		.music-toggle {
			padding: var(--space-1);
		}
	}
</style>
