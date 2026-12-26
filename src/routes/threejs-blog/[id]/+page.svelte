<script lang="ts">
    import '../blog.global.css';
    import { marked } from 'marked';
    import DOMPurify from 'isomorphic-dompurify';
    import HeadshotPic from '#lib/components/blog/ProfilePic.svelte';
    import SEO from '#lib/data/SEO.svelte';
    import Isle from '#lib/data/island-architecture/Isle.svelte';
    import type { Post } from '#lib/data/blog/parseMD.js';

    let { data }: { data: { post: Post | null } } = $props();
    let post = $derived(data.post);

    let formattedDate = $derived(
        post?.date
            ? new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
              })
            : '',
    );

    let sanitizedHtml = $derived(
        post?.content &&
            DOMPurify.sanitize(
                marked.parse(post.content, { async: false }) as string,
            ),
    );

    let renderedHtml = $derived(
        sanitizedHtml && addHtmlTransitionName(sanitizedHtml, post!.id),
    );

    function addHtmlTransitionName(html: string, postId: number): string {
        return html.replace(
            'img',
            `img style="view-transition-name: blog-image-${postId};"`,
        );
    }
</script>

<SEO
    title={post?.title ?? 'Blog Post'}
    description={post?.subtitle ?? "Read more on Gabriel Atwell's blog"}
    image={post?.image}
    type="article"
/>

{#if post}
    <section class="blog-post">
        <div class="author-row">
            <div class="headshot">
                <HeadshotPic />
            </div>

            <div class="post-description">
                <p class="name">gabe atwell</p>

                {#if formattedDate}
                    <time class="date">{formattedDate}</time>
                {/if}
            </div>
        </div>

        <div class="post-content">
            {@html renderedHtml}
        </div>

        <Isle
            component={() => import('./Scene.svelte')}
            props={{ post }}
            when="visible"
            rootMargin="400px"
        >
            <div class="scene-fallback">Loading 3D Scene...</div>
        </Isle>
    </section>

    <a class="go-back" href="/threejs-blog">go back</a>
{:else}
    <p class="not-found">Post not found..</p>
{/if}

<style>
    .blog-post {
        max-inline-size: 60vw;
        margin-block-start: max(var(--nav-height), 5em);
        margin-inline: auto;
        padding: calc(var(--space-md) + 1rem);

        @media (width <= 768px) {
            max-inline-size: 100vw;
            margin-block-start: calc(var(--nav-height) + 2em);
            margin-inline: auto;
        }
    }

    .post-content {
        line-height: 1.7;

        & :global(pre) {
            background: transparent;
            max-inline-size: 100%;
            inline-size: fit-content;
            overflow-x: auto;
            overscroll-behavior-x: contain;
        }

        & :global(pre code) {
            background: var(--blackest);
            @supports (color: oklch(from red 0 0 0)) {
                background: oklch(from var(--clr-black) 0.05 c h);
            }
            border: 1px solid var(--fg);
            color: var(--fg);
            font-family: var(--mono);
            font-size: clamp(var(--sm), 1vw, 1.1rem);
            inline-size: fit-content;
        }

        & :global(code) {
            background: var(--clr-black);
            color: var(--fg);
            font-family: var(--mono);
        }
    }

    .scene-fallback {
        height: 60vh;
        min-height: 400px;
        display: grid;
        place-items: center;
        background: var(--clr-dark-500);
        color: var(--clr-light-500);
    }

    .go-back {
        text-shadow: none;
        text-decoration: none;
        @supports (color: oklch(from red 0 0 0)) {
            color: oklch(from var(--bg) 0.7 c h);
        }
        font-family: var(--bronova);
        font-size: clamp(var(--sm), 1.52vw, var(--h2));
        font-weight: 500;
        inline-size: fit-content;
        display: block;
        text-align: center;
        margin-inline: auto;

        anchor-name: --back;

        &:focus,
        &:focus-visible {
            background-color: transparent;
            box-shadow: none;
            outline: 1px solid var(--clr-light-500);
        }
    }

    .author-row {
        margin-inline: auto;
        inline-size: fit-content;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 0.75em;
        margin-bottom: 5em;

        & .headshot {
            transform: translateX(-10em);

            @media (width <= 768px) {
                transform: translateX(-3em);
            }
        }

        & .post-description {
            display: flex;
            gap: 1em;

            position: absolute;
            position-anchor: --headshot;
            top: calc(anchor(center) + 2.75em);
            left: calc(anchor(left) + 7em);

            @media (width <= 768px) {
                top: calc(anchor(center) + 3em);
                left: calc(anchor(left) + 4.5em);
                flex-direction: column;
            }

            & .name {
                color: var(--fg);
                font-family: var(--bronova-bold);
                font-size: clamp(var(--sm), 1.5vw, var(--h4));
                font-weight: 400;
                letter-spacing: 0.08em;
                opacity: 0.7;
                white-space: nowrap;
            }

            & .date {
                @supports (color: oklch(from red 0 0 0)) {
                    color: oklch(from var(--fg) 0.9 c h);
                }
                font-family: var(--mono);
                font-size: clamp(var(--xs), 1.25vw, var(--h4));
                font-weight: 500;
                opacity: 0.7;
                white-space: nowrap;

                @media (width <= 768px) {
                    margin-top: -2.5em;
                    font-weight: 700;
                }
            }
        }
    }

    .not-found {
        text-align: center;
        font-family: var(--thunder);
        font-size: clamp(var(--sm), 1.52vw, var(--h4));
        font-weight: 700;
        color: var(--clr-gray-500);
    }
</style>
