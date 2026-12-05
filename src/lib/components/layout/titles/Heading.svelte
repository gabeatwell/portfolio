<script lang="ts">
    import Title from '#lib/components/layout/titles/Title.svelte';
    import Popover from '#lib/components/layout/css/Popover.svelte';

    interface Props {
        title: string;
        title2?: string;
        viewTransitionName?: string;
        popoverTitle?: string;
        popoverText?: string;
    }

    let {
        title,
        title2,
        viewTransitionName,
        popoverTitle = '',
        popoverText = '',
    }: Props = $props();
</script>

<div class="header">
    <div class="title">
        <Title {title} {title2} {viewTransitionName} />
    </div>

    {#if popoverText}
        <div class="popover">
            <Popover title={popoverTitle} text={popoverText} />
        </div>
    {/if}
</div>

<style>
    /* fallback */
    .header {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1rem;
        margin-right: 5em;

        @media (width <= 768px) {
            flex-direction: column;
            margin-right: 0;
        }
    }

    @supports (position-area: right) {
        .header {
            display: block;
        }

        .title {
            inline-size: fit-content;
            margin-inline: auto;
        }

        .popover {
            position: absolute;
            position-anchor: --title;
            position-area: right;
            margin-inline-start: 0.75em;

            /* on narrow screens - fall below instead of overflowing */
            position-try-fallbacks:
                left,
                bottom center;

            @media (width <= 990px) {
                position-area: bottom center;
                margin-inline-start: 0;
                margin-block-start: 0.5rem;
            }
        }
    }
</style>
