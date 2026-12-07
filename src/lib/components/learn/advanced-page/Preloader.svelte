<script lang="ts">
    import { getPreloaderState } from '#lib/data/stores/preloadStore.svelte.js';
    import { preloader } from '#lib/attachments/gsap/preloader.js';

    let preloaderVisible: boolean = $state<boolean>(true);
    const preloaderState = getPreloaderState();

    function portal(node: HTMLElement) {
        const host = document.body;
        host.appendChild(node);

        return {
            destroy() {
                if (host.contains(node)) host.removeChild(node);
            },
        };
    }

    function handlePreloaderComplete() {
        preloaderVisible = false;
        preloaderState.done = true;
    }
</script>

{#if preloaderVisible}
    <div
        use:portal
        {@attach preloader({ onComplete: handlePreloaderComplete })}
        class="preloader"
        id="preloader"
    >
        {#each Array(10) as _, i}
            <div class="preloader-line"></div>
        {/each}
    </div>
{/if}

<style>
    .preloader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        z-index: 2147483647;
        display: flex;
        align-items: center;
        justify-content: center;

        transform: translateZ(0);
        isolation: isolate;
        background: var(--bg);
        @supports (color: oklch(from red 0 0 0)) {
            background: oklch(from var(--bg) 0.3 c h)
        }

        & .preloader-line {
            --clr-light-500-fade: oklch(from var(--clr-light-500) l c h / 0.82);
            flex: 1;
            height: 100vh;
            background-color: var(--clr-light-500-fade);
            transform-origin: right;
        }
    }

    :global(html:not(.js)) .preloader {
        display: none;
    }
</style>
