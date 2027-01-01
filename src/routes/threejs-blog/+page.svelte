<script lang="ts">
    import { getPosts } from './data.remote';
    import SEO from '#lib/data/SEO.svelte';

    let posts = await getPosts();
</script>

<SEO
    title="Blog - Learn Three.js"
    description="Learn Three.js Techniques - Learn the basics of 3d design on the web with three.js"
    keywords="three.js blog, three.js tutorial, web development, gabe atwell blog, gabe three.js blog"
/>

<header class="blog-header">
    <h2 class="blog-title">
        Learn <span style="view-transition-name: three-heading;">Three.js</span>
    </h2>

    <aside class="pdf-link">
        <a href="/threejayess/threejs-pdf.pdf" target="_blank">
            <h2 class="pdf">how-to pdf</h2>
        </a>
    </aside>
    <aside class="examples-link">
        <a href="/threejs-blog/three-components">
            <h2 class="examples">examples</h2>
        </a>
    </aside>
</header>

<div class="post-grid">
    {#each posts as post, index (post.id)}
        <section class="complete-post">
            {#if post.image}
                <a href="/threejs-blog/{post.id}">
                    <img
                        class="post-image"
                        src={post.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        style="view-transition-name: blog-image-{post.id};"
                    />
                </a>
            {/if}

            <div class={['title-wrapper', { 'no-subtitle': !post.subtitle }]}>
                <p class="post-index">{index + 1}</p>
                <h2 class="title">
                    <a class="title-link" href="/threejs-blog/{post.id}"
                        >{post.title}</a
                    >
                </h2>
            </div>

            <p class="subtitle">{post.subtitle}</p>
        </section>
    {/each}
</div>

<style>
    .complete-post {
        border: 2px solid var(--fg);
        border-radius: var(--radius);
        padding: 0 0.05em;

        &:has(.subtitle) .title-wrapper {
            padding: 0;
        }

        & .title-wrapper {
            padding-bottom: calc(var(--space-md) + 0.8rem);

            &.no-subtitle {
                position: relative;
                display: flex;
                flex-direction: column;
                justify-content: center;
                flex: 1;
                inline-size: 100%;
                padding-bottom: calc(var(--space-md) + 0.8rem);

                & .post-index {
                    transform: none;
                }
            }
        }

        & .title {
            font-family: var(--bronova-bold);
            font-weight: 800;
            color: var(--clr-gray-500-fade);

            & .title-link {
                color: var(--fg);
                font-weight: 300;
            }
        }

        & .subtitle {
            font-family: var(--bronova);
            font-size: clamp(var(--sm), 1.15vw, var(--h5));
            font-weight: 400;
            @supports (color: oklch(from red 0 0 0)) {
                color: oklch(from var(--fg) l c h / 0.7);
            }
            padding-bottom: calc(var(--space-md) - 0.2em);

            &:empty {
                display: none;
            }
        }

        & .post-image {
            max-width: 100%;
            height: auto;
            border-radius: 8px;
        }
    }

    .post-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1em;
        padding: calc(var(--space-md) - 0.2rem) calc(var(--space-md) * 4);

        @media (width <= 768px) {
            padding: 1em 0;
            gap: 0;
            margin: 0;
            padding: 0;
        }

        & section {
            background: transparent;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 0.05em;
            padding: 0;
            position: relative;

            & .title {
                font-family: var(--thunder);
                font-size: clamp(var(--h4), 2vw, var(--h2));
                font-weight: 800;
                text-transform: uppercase;
                margin-bottom: -0.35em;

                @media (width <= 768px) {
                    margin-top: 0.75em;
                }
            }

            & .post-index {
                position: absolute;
                inset: 0;
                transform: translateY(29%);
                display: flex;
                justify-content: center;
                align-items: center;
                pointer-events: none;
                margin: 0;

                font-family: var(--ultra);
                font-size: clamp(5rem, 7vw, 8rem);
                color: var(--clr-dark-500);
                text-shadow:
                    0 0 1px var(--clr-dark-500),
                    -1px -1px 0 var(--clr-light-500),
                    1px -1px 0 var(--clr-light-500),
                    -1px 1px 0 var(--clr-light-500),
                    1px 1px 0 var(--clr-light-500),
                    -1px 0 0 var(--clr-light-500),
                    1px 0 0 var(--clr-light-500),
                    0 -1px 0 var(--clr-light-500),
                    0 1px 0 var(--clr-light-500);
                opacity: 0.125;

                @media (width <= 768px) {
                    transform: translateY(37%);
                }
            }

            & .subtitle {
                margin-block: 0;

                @media (width <= 768px) {
                    margin-bottom: 0.05em;
                }
            }

            & a {
                text-decoration: none;
                color: var(--clr-green-500);

                &:focus,
                &:focus-visible {
                    box-shadow: none;
                    background-color: transparent;
                }
            }
        }
    }

    .blog-header {
        display: flex;
        align-items: center;
        justify-content: space-around;
        gap: 1rem;

        padding-inline: 1rem;
        padding-block-start: calc(var(--nav-height) + 3rem);

        @media (width <= 1205px) {
            padding-block-start: calc(var(--nav-height) + 3rem);
        }
        @media (width <= 990px) {
            flex-direction: column;
            align-items: center;
            gap: 0;
            padding-inline: 0;
            padding-block-end: 1rem;
        }
        @media (width <= 912px) {
            padding-block-start: calc(var(--nav-height) + 2rem);
        }
        @media (width <= 768px) {
            padding-block-start: calc(var(--nav-height) + 1.2rem);
            padding-block-end: 2rem;
        }

        & .blog-title {
            --clr-dark-500-fade: oklch(from var(--bg) 0.6 c h);
            --clr-blue-500-fade: color-mix(
                in oklch,
                var(--darkest-blue) 99%,
                transparent 1%
            );
            font-family: var(--ultra);
            font-size: clamp(var(--h3), 5vw, var(--lg));
            font-weight: 500;
            letter-spacing: -0.0075em;
            color: var(--clr-dark-500);
            text-shadow:
                0 0 1px var(--clr-light-500),
                -3px -3px 0 var(--clr-dark-500-fade),
                3px -3px 0 var(--clr-dark-500-fade),
                -3px 3px 0 var(--clr-dark-500-fade),
                3px 3px 0 var(--clr-dark-500-fade),
                -3px 0 0 var(--clr-dark-500-fade),
                3px 0 0 var(--clr-dark-500-fade),
                0 -3px 0 var(--clr-dark-500-fade),
                0 3px 0 var(--clr-dark-500-fade);
            padding: 0;
            order: 0;
        }

        & .examples-link {
            order: 0;
            block-size: fit-content;

            &:active {
                scale: var(--press-scale);
            }

            & a {
                text-decoration: none;
            }

            & .examples {
                font-family: var(--thunder);
                font-size: clamp(var(--h1), 12vw, var(--lg));
                font-weight: 700;
                transform: rotate(15deg);
                letter-spacing: -0.025em;
                color: var(--clr-success-500);
                text-shadow:
                    0 0 1px var(--clr-dark-500),
                    -2px -2px 0 var(--clr-dark-500),
                    2px -2px 0 var(--clr-dark-500),
                    -2px 2px 0 var(--clr-dark-500),
                    2px 2px 0 var(--clr-dark-500),
                    -2px 0 0 var(--clr-dark-500),
                    2px 0 0 var(--clr-dark-500),
                    0 -2px 0 var(--clr-dark-500),
                    0 2px 0 var(--clr-dark-500);
                text-wrap: nowrap;
                margin: 0;
                padding: 0;
                text-transform: uppercase;
                transition: opacity 0.3s ease-in-out;
                opacity: 0.85;

                @media (width <= 768px) {
                    scale: 0.8;
                    /*margin: 1.5em 0 0.75em 0;*/
                    letter-spacing: 0;
                }

                &:hover {
                    opacity: 1;
                }
            }
        }

        & .pdf-link {
            order: -1;
            block-size: fit-content;

            &:active {
                scale: var(--press-scale);
            }

            & a {
                text-decoration: none;
            }

            & .pdf {
                font-family: var(--thunder);
                font-size: clamp(var(--h1), 12vw, var(--lg));
                font-weight: 700;
                transform: rotate(-15deg);
                letter-spacing: -0.025em;
                color: var(--clr-success-500);
                text-shadow:
                    0 0 1px var(--clr-dark-500),
                    -2px -2px 0 var(--clr-dark-500),
                    2px -2px 0 var(--clr-dark-500),
                    -2px 2px 0 var(--clr-dark-500),
                    2px 2px 0 var(--clr-dark-500),
                    -2px 0 0 var(--clr-dark-500),
                    2px 0 0 var(--clr-dark-500),
                    0 -2px 0 var(--clr-dark-500),
                    0 2px 0 var(--clr-dark-500);
                text-wrap: nowrap;
                margin: 0;
                padding: 0;
                text-transform: uppercase;
                transition: opacity 0.3s ease-in-out;
                opacity: 0.85;

                @media (width <= 768px) {
                    scale: 0.8;
                    /*margin: 1.5em 0 0.75em 0;*/
                    letter-spacing: 0;
                }

                &:hover {
                    opacity: 1;
                }
            }
        }
    }

    ::view-transition-group(three-heading) {
        animation-duration: 0.6s;
        animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }

    :global(::view-transition-new(three-heading)) {
        animation-duration: 0.4s;
        animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
</style>
