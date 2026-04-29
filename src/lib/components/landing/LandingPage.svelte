<script>
	import CategoryFilter from '$lib/components/landing/CategoryFilter.svelte';
	import Footer from '$lib/components/landing/Footer.svelte';
	import HeroHeadline from '$lib/components/landing/HeroHeadline.svelte';
	import MusicToggle from '$lib/components/landing/MusicToggle.svelte';
	import PaginationControl from '$lib/components/landing/PaginationControl.svelte';
	import ProjectsGrid from '$lib/components/landing/ProjectsGrid.svelte';
	import TopHeader from '$lib/components/landing/TopHeader.svelte';
	import { getProjects } from '$lib/content/projects';

	const categories = ['Forest', 'Water', 'Mountain'];
	const allProjects = getProjects();

	let activeCategory = $state(categories[0]);
	let currentPage = $state(1);

	const pageSize = 4;

	const filteredProjects = $derived(
		allProjects.filter((project) => project.category === activeCategory)
	);

	const totalPages = $derived(Math.max(1, Math.ceil(filteredProjects.length / pageSize)));

	const paginatedProjects = $derived(
		filteredProjects.slice((currentPage - 1) * pageSize, currentPage * pageSize)
	);

	/** @param {string} category */
	function selectCategory(category) {
		if (activeCategory === category) return;
		activeCategory = category;
		currentPage = 1;
	}

	/** @param {number} page */
	function changePage(page) {
		currentPage = Math.min(totalPages, Math.max(1, page));
	}
</script>

<main class="landing-page">
	<MusicToggle />
	<div class="inner">
		<TopHeader />
		<HeroHeadline />

		<section class="projects-area" aria-label="Project listing">
			<CategoryFilter {categories} {activeCategory} onSelect={selectCategory} />

			{#if paginatedProjects.length > 0}
				<ProjectsGrid projects={paginatedProjects} />
			{:else}
				<p class="empty-state">No projects available for this year.</p>
			{/if}
		</section>

		<PaginationControl {currentPage} {totalPages} onChange={changePage} />
		<Footer />
	</div>
</main>

<style>
	:global(body) {
		background: var(--color-page-bg);
		color: var(--color-text-primary);
	}

	.landing-page {
		min-height: 100vh;
		padding: var(--page-pad-block-start) var(--page-pad-inline) var(--space-16);
		background:
			repeating-radial-gradient(circle at 10% 12%, rgb(70 82 62 / 0.08) 0 1px, transparent 1px 8px),
			radial-gradient(circle at 78% -6%, rgb(142 170 130 / 0.18), transparent 32%),
			radial-gradient(circle at 14% 72%, rgb(189 205 185 / 0.2), transparent 36%),
			var(--color-page-bg);
	}

	.inner {
		width: min(var(--content-max-width), 100%);
		margin-inline: auto;
		display: grid;
		gap: var(--section-gap);
	}

	.projects-area {
		display: grid;
		gap: var(--space-6);
	}

	.empty-state {
		margin: 0;
		padding: var(--space-6);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-card);
		font-family: var(--font-secondary);
		font-size: var(--text-body);
		color: var(--color-text-muted);
	}
</style>
