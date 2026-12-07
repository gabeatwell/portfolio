<script lang="ts">
    import { selectedThreeComponent } from '#lib/data/stores/threejsComponent.js';
    import { componentImportMap } from '#lib/threejs/threeComponentImports.js';
    import type { Component } from 'svelte';
    import { page } from '$app/state';
    import { onMount } from 'svelte';
    import ExamplesTitle from './ExamplesTitle.svelte';
    import OfflineAssetGuard from '#lib/components/offline/OfflineAssetGuard.svelte';

    type ComponentType = Component<Record<string, never>>;

    // stable identity - the guard effect doesn't rerun on every render
    const NO_ASSETS: readonly string[] = [];

    let selectedComponent = $state(
        page.url.searchParams.get('component') ?? 'Select',
    );
    let backgroundImage = $derived(
        selectedComponent === 'Select'
            ? 'repeating-linear-gradient(0deg, transparent, transparent 98px, var(--clr-gray-500) 98px, var(--clr-gray-500) 100px), repeating-linear-gradient(90deg, transparent, transparent 98px, var(--clr-gray-500) 98px, var(--clr-gray-500) 100px)'
            : 'none',
    );
    let SelectedComponent: ComponentType | null = $state(null);
    let requiredAssets = $derived(
        componentImportMap[selectedComponent]?.assets ?? NO_ASSETS,
    );

    $effect(() => {
        const entry = componentImportMap[selectedComponent];

        if (entry) {
            entry.import().then((mod) => (SelectedComponent = mod.default));
        } else {
            SelectedComponent = null;
        }
    });

    onMount(() => {
        // cleanup when navigating away
        return () => selectedThreeComponent.set(null);
    });

    $effect(() => {
        selectedThreeComponent.set(
            selectedComponent === 'Select' ? null : selectedComponent,
        );
    });

    $effect(() => {
        function onExit() {
            selectedComponent = 'Select';
        }
        window.addEventListener('exit-game', onExit);

        return () => window.removeEventListener('exit-game', onExit);
    });
</script>

<div class="wholeScreen" style:background-image={backgroundImage}>
    <div class="content">
        {#if SelectedComponent}
            {#key selectedComponent}
                <OfflineAssetGuard assets={requiredAssets}>
                    <SelectedComponent />
                </OfflineAssetGuard>
            {/key}
        {:else if selectedComponent === 'Select'}
            <ExamplesTitle text="examples" />

            <p>
                *be advised that these components will still work even if you
                have animation effects turned off.
            </p>
        {/if}
    </div>
</div>

<select bind:value={selectedComponent} class="select">
    <option value="Select" disabled>select a component</option>
    <option value="Environment">environment mapping</option>
    <option value="PictureParticles">picture particles</option>
    <option value="HeroCanvas">hero section</option>
    <option value="PostProcess">post-processing</option>
    <option value="Loader">loading bar</option>
    <option value="killgrid">killgrid</option>
    <option value="Carousel">image carousel</option>
</select>

<style>
    .select {
        inline-size: clamp(200px, 20vw, 300px);
        position: fixed;
        bottom: 1.5em;
        left: 25%;
        transform: translateX(-50%);
        background-color: var(--blackest);
        @supports (color: oklch(from red 0 0 0)) {
            background-color: oklch(from var(--clr-black) 0.05 c h)
        }
        @supports (color: oklch(from red 0 0 0)) {
            color: oklch(from var(--fg) 0.9 c h)
        }
        font-weight: 700;
        z-index: 99;
        touch-action: auto;
        text-overflow: ellipsis;

        @media (width <= 768px) {
            top: 5.8em;
            bottom: auto;
            left: 50%;
        }

        & option {
            font-family: var(--bronova);
            font-size: clamp(var(--sm), 1.2vw, var(--h4));
            font-weight: 500;
        }
    }

    .wholeScreen {
        inline-size: 100vw;
        block-size: 100vh;
        position: fixed;
        top: 0;
        left: 0;
        background-color: var(--blackest);
        @supports (color: oklch(from red 0 0 0)) {
            background-color: oklch(from var(--clr-black) 0.05 c h)
        }

        @media (width <= 500px) {
            overflow-y: auto;
            overscroll-behavior: contain;
        }

        & .content {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            min-block-size: 100svh;
            position: relative;

            & p {
                font-family: var(--bronova);
                font-size: clamp(var(--sm), 1.25vw, var(--h5));
                font-weight: 600;
                text-align: center;
                margin-top: 1em;
                max-inline-size: 600px;
                padding-inline: var(--space-xxs);
            }
        }
    }
</style>
