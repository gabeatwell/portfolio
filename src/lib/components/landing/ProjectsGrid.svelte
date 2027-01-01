<script lang="ts">
    import { reveal } from '#lib/attachments/ui/reveal.ts';

    interface Props {
        projects?: {
            url: string;
            img: { src: string; srcset?: string; sizes?: string };
            title: string;
            fit?: string;
        }[];
    }

    let { projects = [] }: Props = $props();
</script>

<section class="projects-grid" {@attach reveal}>
    {#each projects as project}
        <a href={project.url} class="project-card">
            <img
                class={{ contain: project.fit === 'contain' }}
                src={project.img.src}
                srcset={project.img.srcset}
                sizes={project.img.sizes}
                alt={project.title}
                loading="lazy"
            />

            <div class="overlay">
                <p>{project.title}</p>
            </div>
        </a>
    {/each}
</section>

<style>
    .projects-grid {
        --card-min: 300px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.2rem 0.1rem;
        margin-bottom: 3rem;

        @media (width <= 500px) {
            gap: 0.1rem;
            margin-bottom: 3em;
        }

        & .project-card {
            flex: 0 1 var(--card-min);

            min-inline-size: 0;
            max-inline-size: 100%;

            display: block;
            position: relative;
            overflow: clip;

            /* desktop row centering */
            @media (width >= 1100px) {
                flex-basis: calc(33.333% - 0.1rem);
            }
            @media (width <= 500px) {
                flex-basis: 100%;
            }

            & img {
                inline-size: 100%;
                block-size: 100%;
                object-fit: cover;
                display: block;
                border: 1px solid var(--clr-light-500);
                filter: var(--screenshot-filter, none);
                transition:
                    filter 0.3s ease,
                    scale 0.3s ease;

                &.contain {
                    object-fit: contain;
                    transform: scaleX(1.35) scaleY(2.3);
                }
            }

            & .overlay {
                position: absolute;
                inset: 0;
                background: rgba(0, 0, 0, 0.8);
                overflow: clip;

                display: flex;
                align-items: center;
                justify-content: center;
                padding: 1rem;

                opacity: 0;
                transform: translateX(-100%);
                transition:
                    transform 0.4s ease,
                    opacity 0.4s ease;

                & p {
                    color: var(--clr-blue-500);
                    font-family: var(--bronova);
                    font-size: clamp(var(--h6), 1.1vw, var(--h4));
                    font-weight: 700;
                    text-align: center;
                    line-height: 1.1;
                    margin-top: 1.5em;
                }
            }

            &:hover .overlay,
            &:focus .overlay {
                opacity: 1;
                transform: translateX(0);
            }

            &:hover img,
            &:focus img {
                filter: blur(2px);
                scale: 1.05;
            }
        }
    }

    .projects-grid:global([data-reveal='waiting']) .project-card {
        opacity: 0;
    }

    .projects-grid:global([data-reveal='in']) .project-card {
        @media (hover: hover) {
            animation: rise-in 0.5s ease-out backwards;
        }
        animation-delay: calc((sibling-index() - 1) * 60ms);
    }

    @keyframes rise-in {
        from {
            opacity: 0;
            translate: 0 1rem;
        }
    }
</style>
