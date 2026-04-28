<script>
	import ProjectCard from '$lib/components/landing/ProjectCard.svelte';

	let { projects = [] } = $props();
</script>

<section class="projects-grid" aria-label="Projects">
	{#each projects as project (project.slug)}
		<ProjectCard {project} />
	{/each}
</section>

<style>
	.projects-grid {
		display: grid;
		grid-template-columns: repeat(var(--project-columns), minmax(0, 1fr));
		gap: var(--grid-gap);
	}

	@media (max-width: 64rem) {
		.projects-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
