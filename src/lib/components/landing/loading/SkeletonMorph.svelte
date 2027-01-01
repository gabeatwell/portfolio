<script lang="ts">
    import { onMount, type Snippet } from 'svelte';
    import { browser } from '$app/env';

    interface Bar {
        top: number;
        left: number;
        width: number;
        height: number;
        radius: string;
    }

    interface Props {
        loading?: boolean;
        class?: string;
        id?: string;
        children: Snippet;
    }

    let {
        loading = true,
        class: className = '',
        id,
        children,
    }: Props = $props();

    let rootEl: HTMLElement | undefined = $state();
    let contentEl: HTMLElement | undefined = $state();
    let bars = $state<Bar[]>([]);
    let measured = $state(false);

    function buildSkeleton() {
        if (!browser || !rootEl || !contentEl) return;
        const IMG_PLACEHOLDER = { width: 200, height: 200 };

        const base = contentEl.getBoundingClientRect();
        const next: Bar[] = [];

        // Shapes (avatars, images, canvases, explicit markers)
        const shapeSelector =
            '.avatar, img, svg, canvas, video, [data-skeleton="shape"], [data-skeleton-shape]';

        contentEl.querySelectorAll(shapeSelector).forEach((el) => {
            const rect = el.getBoundingClientRect();

            const width = rect.width >= 2 ? rect.width : IMG_PLACEHOLDER.width;
            const height =
                rect.height >= 2 ? rect.height : IMG_PLACEHOLDER.height;

            next.push({
                top: rect.top - base.top,
                left: rect.left - base.left,
                width,
                height,
                radius: getComputedStyle(el).borderRadius || '6px',
            });
        });

        // Text nodes → individual line rects
        const walker = document.createTreeWalker(
            contentEl,
            NodeFilter.SHOW_TEXT,
        );
        let node: Text | null;

        while ((node = walker.nextNode() as Text | null)) {
            if (!node.textContent?.trim()) continue;
            if (node.parentElement?.closest(shapeSelector)) continue;

            const range = document.createRange();
            range.selectNodeContents(node);

            for (const rect of range.getClientRects()) {
                if (rect.width < 2 || rect.height < 2) continue;

                next.push({
                    top: rect.top - base.top,
                    left: rect.left - base.left,
                    width: rect.width,
                    height: rect.height,
                    radius: '6px',
                });
            }
        }

        bars = next;
        measured = true;
    }

    $effect(() => {
        if (!loading) return;

        const id = requestAnimationFrame(() => buildSkeleton());

        // fonts changing reflows
        document.fonts?.ready.then(() => {
            if (loading) buildSkeleton();
        });

        return () => cancelAnimationFrame(id);
    });

    onMount(() => {
        if (!rootEl) return;

        const ro = new ResizeObserver(() => {
            if (loading) buildSkeleton();
        });

        ro.observe(rootEl);
        return () => ro.disconnect();
    });
</script>

<div
    bind:this={rootEl}
    class={[['skeleton-morph ', className].join(''), { 'is-loading': loading, 'is-measured': measured }]}
    {id}
>
    <!-- content -->
    <div
        class="skeleton-morph__content"
        bind:this={contentEl}
        aria-hidden={loading ? 'true' : undefined}
    >
        {@render children()}
    </div>

    <div class="skeleton-morph__layer" aria-hidden="true">
        {#if loading}
            {#each bars as bar (bar.top + '-' + bar.left + '-' + bar.width)}
                <div
                    class="skeleton-morph__bar"
                    style:top="{bar.top}px"
                    style:left="{bar.left}px"
                    style:width="{bar.width}px"
                    style:height="{bar.height}px"
                    style:border-radius={bar.radius}
                ></div>
            {/each}
        {/if}
    </div>
</div>

<style>
    .skeleton-morph {
        position: relative;
        width: 100%;
    }

    .skeleton-morph__content {
        opacity: 0;
        transform: translateY(6px);
        transition:
            opacity 0.45s ease 0.08s,
            transform 0.45s ease 0.08s;
    }

    .skeleton-morph:not(.is-loading) .skeleton-morph__content {
        opacity: 1;
        transform: none;
    }

    .skeleton-morph__layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background-color: transparent;
        transition:
            opacity 0.45s ease,
            transform 0.45s ease;
    }

    .skeleton-morph:not(.is-loading) .skeleton-morph__layer {
        opacity: 0;
        transform: scale(0.985);
    }

    .skeleton-morph__bar {
        position: absolute;
        background: linear-gradient(
            90deg,
            oklch(from var(--fg) 0.75 c h) 25%,
            oklch(from var(--fg) 0.5 c h) 50%,
            oklch(from var(--fg) 0.25 c h) 75%
        );
        background-size: 200% 100%;
        animation: skeleton-shimmer 1.4s infinite linear;
    }

    :global([data-theme='light']) .skeleton-morph__bar {
        --skeleton-base: var(--clr-gray-200, #e2e5f0);
        --skeleton-highlight: #f0f2f8;
    }

    :global([data-theme='dark']) .skeleton-morph__bar {
        --skeleton-base: var(--clr-gray-500-fade, #2a2d3a);
        --skeleton-highlight: var(--light, #3a3e4f);
    }

    .skeleton-morph.is-loading :global(img),
    .skeleton-morph.is-loading :global(video),
    .skeleton-morph.is-loading :global(canvas) {
        inline-size: 100%;
        block-size: 200px;
        object-fit: cover;
    }

    @keyframes skeleton-shimmer {
        0% {
            background-position: 200% 0;
        }
        100% {
            background-position: -200% 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .skeleton-morph__bar {
            animation: none;
        }

        .skeleton-morph__content,
        .skeleton-morph__layer {
            transition: none;
        }
    }
</style>
