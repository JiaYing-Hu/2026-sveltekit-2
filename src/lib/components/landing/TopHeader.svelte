<header class="top-header">
	<a href="/" class="brand-link">VERDANT</a>
	<nav aria-label="Primary" class="nav">
		<a href="/about" class="nav-link">About</a>
		<a href="https://instagram.com/webdesign_ddc" class="nav-link" rel="noreferrer" target="_blank">@webdesign_ddc</a>
	</nav>
</header>

<style>
	.top-header {
		height: var(--header-height);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--header-gap);
		padding-bottom: var(--space-2);
		border-bottom: 1px solid color-mix(in srgb, var(--color-border-subtle) 88%, transparent);
	}

	.brand-link {
		text-decoration: none;
		font-family: var(--font-editorial);
		font-size: clamp(1rem, 1.4vw, 1.2rem);
		font-weight: var(--weight-regular);
		line-height: var(--leading-tight);
		letter-spacing: 0.08em;
		color: var(--color-text-secondary);
		transition: var(--transition-color);
	}

	.nav {
		display: flex;
		align-items: center;
		gap: var(--space-5);
	}

	.nav-link {
		font-family: var(--font-secondary);
		font-size: var(--text-nav);
		font-weight: var(--weight-regular);
		line-height: var(--leading-normal);
		color: var(--color-text-secondary);
		text-decoration: none;
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		font-size: 0.75rem;
		transition: var(--transition-color);
		position: relative;
	}

	.brand-link:hover,
	.nav-link:hover {
		color: var(--color-link);
	}

	.nav-link::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -0.2rem;
		height: 1px;
		background: currentcolor;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform var(--dur-slow) var(--ease-standard);
	}

	.nav-link:hover::after {
		transform: scaleX(1);
	}

	.brand-link:focus-visible,
	.nav-link:focus-visible {
		outline: 2px solid var(--color-focus-ring);
		outline-offset: 4px;
		border-radius: var(--radius-xs);
	}

	@media (max-width: 40rem) {
		.top-header {
			flex-wrap: wrap;
			height: auto;
			row-gap: var(--space-3);
		}
	}
</style>
