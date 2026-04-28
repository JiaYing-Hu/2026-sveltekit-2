<header class="top-header">
	<a href="/" class="brand-link">W-D</a>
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
	}

	.brand-link {
		text-decoration: none;
		font-family: var(--font-primary);
		font-size: var(--text-nav);
		font-weight: var(--weight-medium);
		line-height: var(--leading-tight);
		letter-spacing: var(--tracking-tight);
		color: var(--color-text-primary);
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
		transition: var(--transition-color);
	}

	.brand-link:hover,
	.nav-link:hover {
		color: var(--color-brand-400);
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
