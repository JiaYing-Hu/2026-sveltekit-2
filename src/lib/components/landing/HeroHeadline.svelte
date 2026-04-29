<section class="hero" aria-labelledby="hero-title">
	<p class="eyebrow">Nature Journal</p>
	<h1 id="hero-title">{heroContent.title}</h1>
	<p class="dek">{heroContent.subtitle}</p>
	<div class="hero-atmosphere" role="img" aria-label="Immersive misty landscape"></div>
</section>

<script>
	/** @typedef {'Forest' | 'Water' | 'Mountain'} Category */
	/** @typedef {{ title: string; subtitle: string }} MoodContent */

	let { activeCategory = 'Forest' } = $props();

	/** @type {Record<Category, MoodContent>} */
	const moodContent = {
		Forest: {
			title: 'Where silence becomes green.',
			subtitle: 'Soft light, moss, leaves, and quiet paths.'
		},
		Water: {
			title: 'Where softness begins to flow.',
			subtitle: 'Dew, rain, reflection, and floating bloom.'
		},
		Mountain: {
			title: 'Where distance becomes calm.',
			subtitle: 'Mist, ridges, rain, and hidden peaks.'
		}
	};

	const heroContent = $derived(moodContent[/** @type {Category} */ (activeCategory)] ?? moodContent.Forest);
</script>

<style>
	.hero {
		display: grid;
		justify-items: center;
		gap: var(--space-4);
		padding-block: clamp(var(--space-10), 10vh, var(--space-20)) var(--space-2);
	}

	.eyebrow {
		margin: 0;
		font-family: var(--font-secondary);
		font-size: var(--text-chip);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	h1 {
		max-width: var(--hero-max-width);
		margin: 0;
		text-align: center;
		font-family: var(--font-editorial);
		font-size: var(--text-hero);
		font-weight: var(--weight-regular);
		line-height: 1.02;
		letter-spacing: var(--tracking-tight);
		color: #406028;
	}

	.dek {
		max-width: 28rem;
		margin: 0;
		text-align: center;
		font-family: var(--font-secondary);
		font-size: var(--text-sm);
		line-height: var(--leading-relaxed);
		color: var(--color-text-secondary);
	}

	.hero-atmosphere {
		width: min(100%, 72rem);
		height: var(--hero-media-height);
		border-radius: var(--radius-lg);
		background-image: url('/images/hero/hero-main.png');
		background-size: cover;
		background-position: center 42%;
		background-repeat: no-repeat;
		background-color: #b8c2b4;
		filter: saturate(0.88) contrast(0.94);
		position: relative;
		overflow: hidden;
	}

	.hero-atmosphere::before,
	.hero-atmosphere::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.hero-atmosphere::before {
		background:
			radial-gradient(circle at 68% 28%, rgb(255 223 140 / 0.42), transparent 35%),
			radial-gradient(circle at 30% 76%, rgb(96 130 110 / 0.28), transparent 46%),
			repeating-radial-gradient(circle at 15% 15%, rgb(255 255 255 / 0.12) 0 1px, transparent 1px 8px),
			linear-gradient(180deg, rgb(255 255 255 / 0.12), rgb(18 28 23 / 0.12));
		mix-blend-mode: soft-light;
	}

	.hero-atmosphere::after {
		background:
			linear-gradient(180deg, rgb(245 245 240 / 0.08) 0%, rgb(245 245 240 / 0.32) 100%),
			radial-gradient(circle at 82% 12%, rgb(209 224 200 / 0.18), transparent 42%);
	}
</style>
