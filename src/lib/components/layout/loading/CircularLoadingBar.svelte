<script lang="ts">
</script>

<div class="loader" role="status" aria-label="Loading">
    <div class="dial">
        <svg class="ring" viewBox="0 0 120 120" aria-hidden="true">
            <circle
                class="ring-track"
                cx="60"
                cy="60"
                r="52"
                pathLength="100"
            />
            <circle class="ring-fill" cx="60" cy="60" r="52" pathLength="100" />
        </svg>
        <span class="percentage" aria-hidden="true"></span>
    </div>
    <span class="label">loading</span>
</div>

<style>
    @property --progress {
        syntax: '<number>';
        inherits: true;
        initial-value: 0;
    }

    .loader {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: grid;
        place-content: center;
        justify-items: center;
        gap: 1.1rem;
        background: var(--bg);
        pointer-events: none;
        padding: env(safe-area-inset-top) 1rem env(safe-area-inset-bottom);
        animation: loader 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;

        .dial {
            --dial: clamp(11.7em, 43vw, 18.75em);

            container-type: inline-size;
            display: grid;
            place-content: center;
            inline-size: var(--dial);
            block-size: var(--dial);

            & .ring {
                grid-area: 1 / 1;
                inline-size: 100%;
                block-size: 100%;
                transform: rotate(-90deg);
                overflow: visible;

                & circle {
                    fill: none;
                    stroke-width: 7;
                    stroke-linecap: round;
                }

                & .ring-track {
                    stroke: color-mix(
                        in srgb,
                        var(--clr-dark-500) 18%,
                        transparent
                    );
                    @supports (color: oklch(from red 0 0 0)) {
                        stroke: oklch(from var(--clr-dark-500) 0.75 c h / 0.18);
                    }
                }

                & .ring-fill {
                    stroke: var(--fg);
                    @supports (color: oklch(from red 0 0 0)) {
                        stroke: oklch(from var(--fg) 0.8 c h);
                    }
                    stroke-dasharray: 100;
                    stroke-dashoffset: calc(100 - var(--progress));
                }
            }

            & .percentage {
                grid-area: 1 / 1;
                place-self: center;
                font-family: var(--ultra);
                font-size: 24cqi;
                font-variant-numeric: tabular-nums;
                line-height: 1;
                letter-spacing: -0.02em;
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
                counter-reset: prog calc(var(--progress) * 1);

                &::after {
                    content: counter(prog) '%';
                }
            }
        }

        .label {
            font-family: var(--ultra, system-ui);
            font-size: clamp(var(--h6, 0.85rem), 3.5vw, var(--h4, 1.5rem));
            text-transform: uppercase;
            letter-spacing: 0.16em;
            @supports (color: oklch(from red 0 0 0)) {
                color: oklch(from var(--fg) 0.7 c h)
            }
            opacity: 0.7;
        }
    }

    @keyframes loader {
        from {
            --progress: 0;
            opacity: 1;
        }
        85% {
            opacity: 1;
        }
        to {
            --progress: 100;
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .loader {
            animation: none;
            opacity: 0;
        }
    }
</style>
