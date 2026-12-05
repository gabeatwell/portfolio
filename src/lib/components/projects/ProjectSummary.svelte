<script lang="ts">
    interface Props {
        popoverTitle: string;
        title: string;
        summary: string;
        index?: number;
    }

    let { popoverTitle, title, summary, index = 0 }: Props = $props();
    const uid = $props.id();
</script>

<section class="summary-popover">
    <button
        type="button"
        class="summary-button"
        popovertarget="{uid}-pop"
        style="anchor-name: --{uid};"
    >
        <span
            class="summary-title"
            style="view-transition-name: summary-title-{index};">{title}</span
        >
    </button>

    <div
        id="{uid}-pop"
        popover="auto"
        role="dialog"
        aria-labelledby="{uid}-title"
        class="popover-content"
        style="position-anchor: --{uid}"
    >
        <p id="{uid}-title" class="heading">
            About <span class="span-title">{popoverTitle}</span>
        </p>
        <p class="body">{summary}</p>

        <button
            class="close"
            popovertarget="{uid}-pop"
            popovertargetaction="hide"
            aria-label="Close"
        >
            <svg
                width="800px"
                height="800px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <title>Close</title>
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
    .summary-popover {
        display: inline-block;
        margin-inline: auto;
        pointer-events: auto;
    }

    button {
        background: transparent;
        border: none;
        cursor: pointer;
        font-family: var(--bronova);
        font-size: clamp(var(--h6), 1.5vw, var(--h4));
        font-weight: 600;
        transition: scale 0.15s ease-out;

        &:active {
            scale: var(--press-scale);
        }

        &:focus-visible {
            outline: 2px solid var(--clr-light-500);
            outline-offset: 2px;
        }
    }

    .summary-button {
        margin: 0;
        padding: 0.25rem 1rem;
        color: var(--clr-warning-500);

        &:focus-visible,
        &:focus {
            outline: 1px solid oklch(from var(--clr-gray-500) l c h / 0.5);
            outline-offset: 2px;
            box-shadow: none;
        }
    }

    .close {
        position: absolute;
        top: 0.5em;
        right: 0.5em;
        color: var(--clr-fail-500);

        & svg {
            inline-size: 1.75em;
            block-size: 1.75em;
        }
    }

    [popover] {
        position: fixed;
        inset: auto;
        top: 50%;
        left: 50%;
        margin: 0;
        box-sizing: border-box;
        inline-size: 40vw; /* definite, so text doesn't rewrap while moving */
        max-block-size: 80vh;
        overflow-y: auto;
        padding: var(--padding-modal);
        border: 1px solid oklch(from var(--clr-gray-500) l c h / 0.5);
        border-radius: var(--radius);
        font-family: var(--bronova);
        letter-spacing: 2px;

        /* closed state */
        opacity: 0;
        translate: -50% -50%;
        scale: 0.2 0.08;
        transition:
            top 0.45s cubic-bezier(0.2, 0.9, 0.25, 1.1),
            left 0.45s cubic-bezier(0.2, 0.9, 0.25, 1.1),
            scale 0.45s cubic-bezier(0.2, 0.9, 0.25, 1.1),
            opacity 0.3s ease,
            display 0.45s allow-discrete,
            overlay 0.45s allow-discrete;

        @supports (anchor-name: --a) {
            top: anchor(center);
            left: anchor(center);
        }

        @media (width <= 768px) {
            inline-size: 95%;
            letter-spacing: 1px;
        }
    }

    [popover]:popover-open {
        top: 50%;
        left: 50%;
        opacity: 1;
        scale: 1;
    }

    @starting-style {
        [popover]:popover-open {
            opacity: 0;
            scale: 0.2 0.08;

            @supports (anchor-name: --a) {
                top: anchor(center);
                left: anchor(center);
            }
        }
    }

    [popover]::backdrop {
        background: rgb(0 0 0 / 0%);
        transition:
            background-color 0.45s,
            display 0.45s allow-discrete,
            overlay 0.45s allow-discrete;
    }

    [popover]:popover-open::backdrop {
        background: rgb(0 0 0 / 50%);
    }

    @starting-style {
        [popover]:popover-open::backdrop {
            background: rgb(0 0 0 / 0%);
        }
    }

    .heading {
        margin-top: 2.5rem;
        color: var(--clr-light-500);
        font-size: clamp(var(--sm), 1.25vw, var(--h5));
        font-weight: 200;
    }

    .span-title {
        color: var(--clr-blue-500);
        font-family: var(--bronova-bold);
        font-size: clamp(var(--h6), 2.5vw, var(--h3));
        font-weight: 900;
    }

    .body {
        color: var(--light-gray);
        font-size: clamp(var(--sm), 1.25vw, var(--h5));
        font-weight: 600;
    }

    @media (prefers-reduced-motion: reduce) {
        button,
        [popover],
        [popover]::backdrop {
            transition: none;
        }
    }
</style>
