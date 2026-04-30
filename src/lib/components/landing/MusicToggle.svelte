<script>
	/** @type {HTMLAudioElement | undefined} */
	let audioEl;
	let isPlaying = $state(false);

	const iconSrc = $derived(isPlaying ? '/images/icons/volume-2.svg' : '/images/icons/volume-x.svg');

	async function toggleAudio() {
		if (!audioEl) return;

		if (isPlaying) {
			audioEl.pause();
			audioEl.muted = true;
			isPlaying = false;
			return;
		}

		audioEl.muted = false;

		try {
			await audioEl.play();
			isPlaying = true;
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
	<img class="icon" src={iconSrc} alt="" aria-hidden="true" width="18" height="18" />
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
		top: calc(var(--header-height) + var(--space-4));
		right: var(--page-pad-inline);
		z-index: 80;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-1) var(--space-2);
		border: 0;
		border-radius: var(--radius-pill);
		background: rgb(250 250 249 / 0.72);
		backdrop-filter: blur(4px);
		color: var(--color-text-secondary);
		opacity: 0.9;
		cursor: pointer;
		transition: color 0.3s ease, opacity 0.3s ease, background-color 0.3s ease;
	}

	.music-toggle:hover {
		opacity: 1;
		background: rgb(250 250 249 / 0.88);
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
		display: block;
		width: 1.2rem;
		height: 1.2rem;
		object-fit: contain;
	}

	@media (max-width: 48rem) {
		.music-toggle {
			padding: var(--space-1);
			top: calc(var(--header-height) + var(--space-3));
		}
	}
</style>
