<script lang="ts">
    import { originAware } from './originAware';

    interface Props {
        title: string;
        videoSrc: string;
    }

    let { title, videoSrc }: Props = $props();

    const videoId = `video-popover-${Math.random().toString(36).slice(2, 11)}`;
</script>

<section class="video-popover" aria-label="pwa video tutorial">
    <button class="open-popover" type="button" popovertarget={videoId}>
        {title}
    </button>

    <div id={videoId} popover="auto" data-video-popover {@attach originAware}>
        <div class="video-wrapper">
            <div class="responsive-iframe">
                <iframe
                    src={videoSrc}
                    {title}
                    loading="lazy"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share;"
                    allowfullscreen
                    aria-label={title}
                ></iframe>
            </div>

            <noscript>
                <p>
                    JavaScript is disabled — <a
                        href="https://www.youtube.com/watch?v=_wiOcdEVgks"
                        >watch this tutorial on YouTube</a
                    >.
                </p>
            </noscript>
        </div>

        <button
            data-close
            type="button"
            popovertarget={videoId}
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
                    fill="var(--clr-fail-500)"
                />
                <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M23 4C23 2.34315 21.6569 1 20 1H4C2.34315 1 1 2.34315 1 4V20C1 21.6569 2.34315 23 4 23H20C21.6569 23 23 21.6569 23 20V4ZM21 4C21 3.44772 20.5523 3 20 3H4C3.44772 3 3 3.44772 3 4V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V4Z"
                    fill="var(--clr-fail-500)"
                />
            </svg>
        </button>
    </div>
</section>

<style>
    .video-popover {
        display: inline-block;

        .open-popover {
            background-color: transparent;
            filter: brightness(1);
            color: var(--accent);
            inline-size: fit-content;
            font-family: var(--bronova-bold);
            font-size: clamp(var(--h6), 1.5vw, var(--h4));
            margin: 0;
            padding: 0.1em 0.2em;
            border: none;
            cursor: pointer;
            min-block-size: 44px;
            min-inline-size: 44px;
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
        }

        & [popover][data-video-popover] {
            max-block-size: 90vh;
            inline-size: min(95%, 900px);
            padding: var(--padding-button);
            margin-inline: auto;
            margin-block: auto;
            position: fixed;
            inset: 0;
            overflow: clip;
            color: var(--fg);
            background: oklch(from var(--clr-black) 0.1 c h);

            @media (width <= 768px) {
                inline-size: 95%;
                min-block-size: 55vh;
            }

            @media (width <= 500px) {
                inline-size: 98%;
                max-block-size: 40vh;
                padding-top: 3rem;
            }

            & [data-close] {
                position: absolute;
                top: 0.1em;
                right: 0.5em;
                inline-size: fit-content;
                padding: 0.1em 0.2em;

                @media (width <= 768px) {
                    top: -0.01em;
                    right: -0.2em;
                }

                background: transparent;
                border: none;
                color: var(--clr-fail-500);
                font-family: var(--bronova-bold);
                font-size: clamp(var(--h5), 1.5vw, var(--h3));
                font-weight: 700;
                cursor: pointer;

                & svg {
                    inline-size: clamp(1.5em, 3vw, 2.5rem);
                    block-size: clamp(1.5em, 3vw, 2.5rem);
                }

                &:focus,
                &:focus-visible {
                    outline: 1px solid var(--clr-light-500);
                }
            }
        }
    }

    .video-wrapper {
        inline-size: 100%;
        max-inline-size: 800px;
        margin-inline: auto;
        display: flex;
        justify-content: center;
        align-items: center;
        block-size: clamp(40vh, 75vh, 80vh);

        @media (width <= 768px) {
            align-items: start;
        }

        & .responsive-iframe {
            position: relative;
            inline-size: 100%;
            max-inline-size: 100%;
            block-size: 0;
            padding-bottom: 76.25%;
            overflow: clip;
            border: 2px solid var(--dark-gray);
            border-radius: var(--radius);

            & iframe {
                position: absolute;
                inset: 0;
                inline-size: 100%;
                block-size: 100%;
            }
        }
    }

    [popover] {
        --radius: 0.2rem;
        --clr-light-500-fade: oklch(from var(--clr-light-500) l c h / 0.25);
        --origin-x: 50%;
        --origin-y: top;
        border: 3px solid var(--clr-light-500-fade);
        border-radius: var(--radius);
        box-shadow: var(--blackest) 0px 20px 25px -5px;
        display: none;
        opacity: 0;
        transform: translateY(2rem);
        transform-origin: var(--origin-x, 50%) var(--origin-y, top);

        position: fixed;
        inset-inline: 0;
        margin-inline: auto;
        top: 5em;
        inline-size: 80%;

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

    /* entry animation */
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
            background-color 0.5s;
    }

    [popover]:popover-open::backdrop {
        background-color: rgb(0 0 0 / 50%);
        backdrop-filter: blur(4px);
    }

    @starting-style {
        [popover]:popover-open::backdrop {
            background-color: rgb(0 0 0 / 0%);
        }
    }

    /* title transition */
    ::view-transition-group(video-title) {
        animation-duration: 0.5s;
        animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }

    ::view-transition-old(video-title),
    ::view-transition-new(video-title) {
        mix-blend-mode: normal;
    }
</style>
