<script lang="ts">
    import { useLoading } from '#lib/data/context/loading.svelte.ts';
    import { fade } from 'svelte/transition';

    const loading = useLoading();
    let progress = $state(0);
    let display = $derived(Math.round(progress));

    $effect(() => {
        const loaded = loading.isLoaded;
        if (loaded) {
            progress = 100;
            return;
        }

        progress = 0;
        let frame: number;
        const start = performance.now();
        const cap = 100;
        const duration = 1600;

        const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            progress = cap * eased;
            display = Math.round(progress);
            if (t < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    });
</script>

<div
    class="bar-wrapper"
    transition:fade={{ duration: 280 }}
    role="status"
    aria-live="polite"
    aria-label="Loading {display}"
>
    <div class="bar-meta">
        <span class="label">loading</span>
        <span class="percentage">{display}<span class="unit">%</span></span>
    </div>

    <div class="track" aria-hidden="true">
        <div class="fill" style="--p: {progress}%">
            <!-- <div class="glow"></div> -->
            <!-- <div class="shimmer"></div> -->
            <div class="solid-fill"></div>
        </div>
    </div>
</div>

<style>
    .bar-wrapper {
        position: fixed;
        inset: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        z-index: 9999;
        background: var(--bg);
        padding-inline: clamp(1rem, 5vw, 1.5rem);
        padding-top: env(safe-area-inset-top);
        padding-bottom: env(safe-area-inset-bottom);

        .bar-meta {
            display: flex;
            align-items: baseline;
            justify-content: center;
            gap: 2em;
            inline-size: min(280px, 78vw);
            margin-bottom: 0.75rem;
            font-family: var(--ultra, system-ui);
            letter-spacing: 0.06em;
            text-transform: uppercase;
            gap: 0.75rem;

            @media (width <= 500px) {
                inline-size: min(270px, 82vw);
            }

            @media (width <= 360px) {
                inline-size: min(250px, 84vw);
                margin-bottom: 0.6rem;
            }

            & .label {
                font-size: clamp(var(--h6), 4vw, var(--h3));
                color: #0e0e0e;
                text-shadow:
                    0 0 1px var(--clr-light-500),
                    -1px -1px 0 oklch(from var(--fg) 0.8 c h),
                    1px -1px 0 oklch(from var(--fg) 0.8 c h),
                    -1px 1px 0 oklch(from var(--fg) 0.8 c h),
                    1px 1px 0 oklch(from var(--fg) 0.8 c h),
                    -1px 0 0 oklch(from var(--fg) 0.8 c h),
                    1px 0 0 oklch(from var(--fg) 0.8 c h),
                    0 -1px 0 oklch(from var(--fg) 0.8 c h),
                    0 1px 0 oklch(from var(--fg) 0.8 c h);
                opacity: 0.7;
                white-space: nowrap;
                margin-right: 2em;
            }

            & .percentage {
                font-size: clamp(var(--h5), 4.2vw, var(--h2));
                font-variant-numeric: tabular-nums;
                @supports (color: oklch(from red 0 0 0)) {
                    color: oklch(from var(--fg) 0.79 c h)
                }
                text-shadow:
                    0 0 1px var(--clr-light-500),
                    -2px -2px 0 oklch(from var(--clr-dark-500) 0.1 c h),
                    2px -2px 0 oklch(from var(--clr-dark-500) 0.1 c h),
                    -2px 2px 0 oklch(from var(--clr-dark-500) 0.1 c h),
                    2px 2px 0 oklch(from var(--clr-dark-500) 0.1 c h),
                    -2px 0 0 oklch(from var(--clr-dark-500) 0.1 c h),
                    2px 0 0 oklch(from var(--clr-dark-500) 0.1 c h),
                    0 -2px 0 oklch(from var(--clr-dark-500) 0.1 c h),
                    0 2px 0 oklch(from var(--clr-dark-500) 0.1 c h);
                font-weight: 500;
                letter-spacing: -0.02em;
                line-height: 1;

                & .unit {
                    font-size: 0.62em;
                    opacity: 0.55;
                    margin-left: 0.04em;
                }
            }
        }

        .track {
            inline-size: min(650px, 78vw);
            block-size: 3.7em;
            border-radius: 0.3rem;
            background: var(--clr-dark-500);
            @supports (color: oklch(from red 0 0 0)) {
                background: oklch(from var(--clr-dark-500) 0.75 c h / 0.18)
            }
            overflow: hidden;
            position: relative;

            @media (width <= 500px) {
                inline-size: min(270px, 82vw);
                block-size: 2.6em;
            }

            @media (width <= 360px) {
                inline-size: min(250px, 84vw);
            }

            & .fill {
                position: absolute;
                inset: 0 auto 0 0;
                inline-size: var(--p, 0%);
                overflow: hidden;

                & .solid-fill {
                    position: absolute;
                    inset: 0;
                    background-color: var(--bg);
                    @supports (color: oklch(from red 0 0 0)) {
                        background-color: oklch(from var(--bg) 0.35 c h)
                    }
                    border: 2px solid oklch(from var(--fg) 0.8 c h);
                }
            }
        }
    }

    @keyframes shimmer {
        0% {
            background-position: 120% 0;
        }
        100% {
            background-position: -20% 0;
        }
    }
</style>
