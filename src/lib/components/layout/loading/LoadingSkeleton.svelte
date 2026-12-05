<svg
    aria-live="polite"
    aria-label="loading-aria"
    role="status"
    width="400"
    height="160"
    viewBox="0 0 400 160"
    preserveAspectRatio="xMidYMid meet"
    class="loading-skeleton"
>
    <title>Loading...</title>

    <rect
        x="0"
        y="0"
        width="100%"
        height="100%"
        clip-path="url(#clip-path)"
        style="fill: url(#fill);"
    ></rect>
    <defs>
        <clipPath id="clip-path" class="skeleton-lines">
            <rect x="48" y="5" rx="3" ry="3" width="88" height="13" />
            <rect x="48" y="24" rx="3" ry="3" width="52" height="13" />
            <rect x="0" y="56" rx="3" ry="3" width="410" height="13" />
            <rect x="0" y="83" rx="3" ry="3" width="380" height="13" />
            <rect x="0" y="110" rx="3" ry="3" width="178" height="13" />
            <circle cx="20" cy="20" r="20" />
        </clipPath>

        <linearGradient
            id="fill"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
            spreadMethod="pad"
        >
            <stop
                offset="0"
                stop-color="oklch(from var(--clr-dark-500) 0.75 c h)"
                stop-opacity="0.35"
            />
            <stop
                offset="0.5"
                stop-color="oklch(from var(--fg) 0.75 c h)"
                stop-opacity="0.7"
            />
            <stop
                offset="1"
                stop-color="oklch(from var(--clr-dark-500) .75 c h)"
                stop-opacity="0.35"
            />
            <animateTransform
                attributeName="gradientTransform"
                type="translate"
                values="-1 0; 1 0"
                dur="2.2s"
                repeatCount="indefinite"
            />
        </linearGradient>
    </defs>
</svg>

<style>
    svg.loading-skeleton {
        display: block;
        margin-block: auto;
        margin-inline: auto;
        width: 55vw;
        height: auto;

        @media (width <= 500px) {
            width: 80vw;
        }
    }
</style>
