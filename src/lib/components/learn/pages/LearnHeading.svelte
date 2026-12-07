<script lang="ts">
    import { animateLearnHeading } from '#lib/attachments/gsap/learnHeading.js';
    import { prefersReducedMotion } from '#lib/data/reduced-motion.svelte.ts';

    interface Props {
        title1: string;
        title2: string;
        span: string;
        viewTransitionName?: string;
        transitionPath?: string;
    }

    let { title1, title2, span, viewTransitionName, transitionPath }: Props =
        $props();

    let transitionName = $derived(viewTransitionName || '');
    const reduce = prefersReducedMotion();
</script>

{#if !reduce()}
    <section class="animated-title" {@attach animateLearnHeading}>
        <h2 class="left-word">{title1}</h2>
        <span class="middle-word">{span}</span>
        <h2
            class="right-word"
            style:view-transition-name={transitionName}
            style:view-transition-class="learn-heading"
        >
            {title2}
        </h2>
    </section>
{/if}

<style>
    .animated-title {
        display: flex;
        justify-content: center;
        align-items: center;
        padding-top: clamp(
            calc(var(--space-md) - 0.2rem),
            3vw,
            var(--space-lg)
        );
        z-index: 1;
        opacity: 0.8;

        .left-word,
        .right-word {
            color: var(--fg);
            font-family: var(--serif);
            font-size: clamp(var(--h6), 8vw, var(--xl));
            font-weight: 900;
            margin-top: 2.5%;
            letter-spacing: 1px;
            text-transform: lowercase;
            z-index: 2;

            @media (width <= 768px) {
                margin-top: 0;
            }
        }

        .middle-word {
            font-family: var(--ultra);
            font-size: clamp(4rem, 10vw, 15rem);
            letter-spacing: 0px;
            z-index: 1;
            @supports (color: oklch(from red 0 0 0)) {
                color: oklch(from var(--clr-black) 0.1 c h)
            }
            text-shadow:
                0 0 1px var(--clr-dark-500),
                -2px -2px 0 var(--clr-light-500),
                2px -2px 0 var(--clr-light-500),
                -2px 2px 0 var(--clr-light-500),
                2px 2px 0 var(--clr-light-500),
                -2px 0 0 var(--clr-light-500),
                2px 0 0 var(--clr-light-500),
                0 -2px 0 var(--clr-light-500),
                0 2px 0 var(--clr-light-500);
        }
    }

    ::view-transition-old(.learn-heading) {
        opacity: 0;
    }

    ::view-transition-group(.learn-heading) {
        animation-duration: var(--link-transition-duration);
        animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }

    @media (width <= 768px) {
        ::view-transition-old(.learn-heading) {
            animation: none;
            opacity: 1;
        }

        ::view-transition-new(.learn-heading) {
            animation: none;
        }
    }
</style>
