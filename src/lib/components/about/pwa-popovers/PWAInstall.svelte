<script lang="ts">
    import { originAware } from './originAware';

    interface Props {
        title: string;
        text: string;
        text2: string;
        text3: string;
    }

    let { title, text, text2, text3 }: Props = $props();

    const id = `popover-${Math.random().toString(36).slice(2, 11)}`;
</script>

<section class="instruction-popover" aria-label="pwa instructions">
    <button type="button" popovertarget={id}>
        <span class="pwa-title">{title}</span>
    </button>

    <div {id} popover="auto" {@attach originAware}>
        <!-- <p><span class="pwa-title">{title}</span></p> -->
        <div class="content">
            <p class="indent" data-content>{text}</p>
            <p class="indent" data-content>{text2}</p>
            <p class="indent" data-content>{text3}</p>
        </div>

        <button
            data-close
            type="button"
            popovertarget={id}
            popovertargetaction="hide"
            aria-label="close popover"
        >
            <svg
                width="800px"
                height="800px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M8.00191 9.41621C7.61138 9.02569 7.61138 8.39252 8.00191 8.002C8.39243 7.61147 9.0256 7.61147 9.41612 8.002L12.0057 10.5916L14.5896 8.00771C14.9801 7.61719 15.6133 7.61719 16.0038 8.00771C16.3943 8.39824 16.3943 9.0314 16.0038 9.42193L13.4199 12.0058L16.0039 14.5897C16.3944 14.9803 16.3944 15.6134 16.0039 16.004C15.6133 16.3945 14.9802 16.3945 14.5896 16.004L12.0057 13.42L9.42192 16.0038C9.03139 16.3943 8.39823 16.3943 8.00771 16.0038C7.61718 15.6133 7.61718 14.9801 8.00771 14.5896L10.5915 12.0058L8.00191 9.41621Z"
                    fill="#d33331"
                />
                <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M23 4C23 2.34315 21.6569 1 20 1H4C2.34315 1 1 2.34315 1 4V20C1 21.6569 2.34315 23 4 23H20C21.6569 23 23 21.6569 23 20V4ZM21 4C21 3.44772 20.5523 3 20 3H4C3.44772 3 3 3.44772 3 4V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V4Z"
                    fill="#d33331"
                />
            </svg>
        </button>
    </div>
</section>

<style>
    .instruction-popover {
        display: inline-block;
        position: relative;
        anchor-name: --instruction-popover;

        & [data-content] {
            text-align: left;
            font-size: clamp(var(--sm), 1.25vw, var(--h4));

            display: flex;
            flex-direction: column;
            align-items: center;
        }

        & button {
            background-color: transparent;
            filter: brightness(1);
            color: var(--accent);
            width: fit-content;
            font-family: var(--bronova-bold);
            font-size: clamp(var(--h6), 1.5vw, var(--h4));
            margin: 0;
            padding: 0.1em 0.2em;
            border: none;
            cursor: pointer;
            transition: scale 0.15s ease-out;

            @media (hover: hover) {
                &:not(:hover) {
                    opacity: 0.85;
                }
            }

            &:active {
                scale: var(--press-scale);
            }

            &:focus {
                outline: 1px solid var(--clr-light-500);
                background: transparent;
            }

            & .pwa-title {
                view-transition-name: pwa-title;
            }
        }

        div {
            color: var(--fg);
            background: var(--blackest);
            @supports (color: oklch(from red 0 0 0)) {
                background: oklch(from var(--clr-black) 0.1 c h)
            }
            padding-block-start: 2.5rem;

            @media (width <= 768px) {
                min-inline-size: 95vw;
                inline-size: 100%;
            }

            & .content {
                padding: 1em 0.5em 0.5em 0.5em;

                & p.indent:last-child {
                    margin: 0;
                    padding: 0;
                }
            }

            & [data-close] {
                position: absolute;
                inset-inline-end: 0;
                inset-block-start: 0;

                background: transparent;
                border: none;
                @supports (color: oklch(from red 0 0 0)) {
                    color: oklch(from var(--clr-fail-500) 0.6 c h)
                }
                font-family: var(--bronova-bold);
                font-size: clamp(var(--h5), 1.5vw, var(--h3));
                font-weight: 700;
                cursor: pointer;

                & svg {
                    inline-size: clamp(1.5em, 3vw, 2.5rem);
                    block-size: clamp(1.5em, 3vw, 2.5rem);
                    fill: var(--clr-fail-500);

                    @supports (color: oklch(from red 0 0 0)) {
                        fill: oklch(from var(--clr-fail-500) 0.6 c h);
                    }
                }

                &:focus,
                &:focus-visible {
                    outline: 1px solid var(--clr-light-500);
                }
            }
        }

        & [popover] {
            margin-inline: auto;
            font-family: var(--bronova);
            font-size: clamp(var(--sm), 5vw, var(--h3));
            letter-spacing: 2px;
            padding: var(--padding-popover);
            color: var(--clr-light-500);
            width: 80%;
            overflow-y: auto;

            @media (width < 500px) {
                letter-spacing: 1px;
                max-height: 70vh;
            }
        }
    }

    [popover] {
        --radius: 0.2rem;
        --clr-light-500-fade: oklch(from var(--clr-light-500) l c h / 0.25);
        border: 3px solid var(--clr-light-500-fade);
        border-radius: var(--radius);
        box-shadow: var(--blackest) 0px 20px 25px -5px;
        padding: var(--padding-button-lg);
        transform-origin: var(--origin-x, 50%) var(--origin-y, top);

        position: fixed;
        inset: 0;
        margin: auto;
        inline-size: 100%;
        max-inline-size: 65%;

        /* close state */
        display: none;
        opacity: 0;
        transform: scale(0.95);
        overlay: none;

        transition:
            opacity 0.35s allow-discrete,
            display 0.35s allow-discrete,
            transform 0.35s allow-discrete,
            overlay 0.35s allow-discrete;
    }

    /* open state */
    [popover]:popover-open {
        display: block;
        opacity: 1;
        transform: scale(1);
        overlay: auto;
    }

    /* --- entry animation --- */
    @starting-style {
        [popover]:popover-open {
            opacity: 0;
            transform: scale(0.75);
        }
    }

    /* backdrop */
    [popover]::backdrop {
        background-color: rgb(0 0 0 / 0%);
        transition:
            display 0.5s allow-discrete,
            overlay 0.5s allow-discrete,
            background-color 0.5s ease-out;
    }

    [popover]:popover-open::backdrop {
        background-color: rgb(0 0 0 / 50%);
    }

    @starting-style {
        [popover]:popover-open::backdrop {
            background-color: rgb(0 0 0 / 0%);
        }
    }
</style>
