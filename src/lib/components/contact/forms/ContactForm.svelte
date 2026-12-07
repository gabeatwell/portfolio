<script lang="ts">
    import { submitContact } from '#routes/contact.remote';
    import SubmitButton from '#lib/components/layout/buttons/SubmitButton.svelte';
    import A11yAnnouncer from '#lib/components/utils/A11yAnnouncer.svelte';
    import Popover from '#lib/components/layout/css/Popover.svelte';
    import MotifPhoto from '../MotifPhoto.svelte';

    let submitStatus = $state<string>('');
    const formOpenedAt = Date.now();
</script>

<A11yAnnouncer message={submitStatus} />

<div class="contact-icons">
    <div class="popover-icon">
        <Popover
            title="need help?"
            text="If contacting for work please provide details about the project you want created.. (is it a new project? or a re-branding? what's your budget and what's the best timeline?)"
        />
    </div>
</div>

<div class="contact-grid">
    <div class="personal-image">
        <MotifPhoto
            photoUrl="https://cdn.jsdelivr.net/gh/gabeatwell/portfolio-assets@assets-1/images/gabe-sketch.webp"
        />
    </div>

    <form {...submitContact} novalidate>
        <!-- honeypot -->
        <input
            {...submitContact.fields._gotcha.as('text')}
            class="honeypot"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
            inert
        />
        <input
            {...submitContact.fields.ts.as('hidden', String(formOpenedAt))}
        />

        <fieldset>
            <div class="field-group">
                <div class="form-group">
                    <label for="name"
                        >name

                        <input
                            {...submitContact.fields.name.as('text')}
                            id="name"
                            required
                            aria-describedby="name-error"
                            autocomplete="name"
                            spellcheck="true"
                            placeholder="Your Name"
                        />
                    </label>

                    {#each submitContact.fields.name?.issues() ?? [] as issue}
                        <p class="field-error">{issue.message}</p>
                    {/each}
                </div>

                <div class="form-group">
                    <label for="email"
                        >email

                        <input
                            {...submitContact.fields.email.as('email')}
                            id="email"
                            required
                            aria-describedby="email-error"
                            autocomplete="email"
                            spellcheck="true"
                            placeholder="Your Email"
                        />
                    </label>

                    {#each submitContact.fields.email?.issues() ?? [] as issue}
                        <p class="field-error">{issue.message}</p>
                    {/each}
                </div>
            </div>

            <div class="form-group">
                <label for="company"
                    >company

                    <input
                        {...submitContact.fields.company.as('text')}
                        id="company"
                        required
                        aria-describedby="company-error"
                        autocomplete="organization"
                        spellcheck="true"
                        placeholder="Your Company (optional)"
                    />
                </label>

                {#each submitContact.fields.company?.issues() ?? [] as issue}
                    <p class="field-error">{issue.message}</p>
                {/each}
            </div>

            <div class="form-group">
                <label for="message"
                    >message

                    <textarea
                        {...submitContact.fields.message.as('text')}
                        id="message"
                        rows="5"
                        required
                        aria-describedby="message-error"
                        spellcheck="true"
                        placeholder="Describe what I can help you with.."
                    ></textarea>
                </label>

                {#each submitContact.fields.message?.issues() ?? [] as issue}
                    <p class="field-error">{issue.message}</p>
                {/each}
            </div>

            <div class="submit-button">
                <SubmitButton />
            </div>
        </fieldset>
    </form>
</div>

<style>
    :global(body.light) form {
        --label-bg: var(--dark-gray);
    }

    * {
        margin: 0;
        padding: 0;
    }

    .contact-icons {
        display: grid;
        place-content: center;
        grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
        grid-template-rows: auto;
        align-items: center;
        margin: -3em 0 1em;

        @media (width <= 768px) {
            margin-top: -4em;
        }

        & .popover-icon {
            display: flex;
            justify-content: space-evenly;
        }
    }

    .contact-grid {
        display: grid;
        grid-template-columns: repeat(2, auto);
        margin-block: 3rem;
        align-items: center;

        @media (width <= 990px) {
            grid-template-columns: 1fr;
        }

        & form {
            --label-bg: var(--dark);
            --100: 100%;
            --input-cap: 75vw;

            @media (width >= 320px) {
                inline-size: 85%;
                margin-inline: auto;
                display: grid;
                padding: var(--space-xs) 0;
            }

            @media (width <= 990px) {
                margin-top: 1.5em;
            }

            .field-group {
                display: flex;
                align-items: center;
                gap: 3em;

                @media (width <= 768px) {
                    flex-direction: column;
                    gap: 0;
                }
            }

            @media (width >= 1024px) {
                fieldset {
                    font-weight: bolder;
                    padding: var(--padding-button-lg);
                    border-radius: 10px;
                    inline-size: 90%;

                    & .form-group input {
                        margin-bottom: 1rem;
                        inline-size: var(--100);
                    }

                    & .form-group textarea {
                        margin-bottom: 1rem;
                        inline-size: var(--100);
                    }
                }
            }

            .honeypot {
                position: absolute;
                left: -9999px;
                opacity: 0;
                height: 0;
                width: 0;
                overflow: hidden;
            }

            & fieldset {
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                inline-size: var(--100);
                margin: 0 auto;
            }

            & .form-group {
                display: flex;
                flex-direction: column;
                inline-size: var(--100);

                & label {
                    transform: translate(20px, 5px);
                    background-color: transparent;
                    inline-size: var(--100);
                    padding: 0;
                    font-family: var(--bronova);
                    font-size: clamp(var(--h6), 1.5vw, var(--h4));
                    font-weight: 500;
                    z-index: 5;
                    border-radius: var(--radius);
                    align-self: flex-start;
                    position: relative;
                    @supports (color: oklch(from red 0 0 0)) {
                        color: oklch(from var(--bg) 0.75 c h)
                    }
                    transition: color 0.3s ease;

                    @media (width <= 500px) {
                        transform: translate(0px, 7px);
                    }

                    &::before {
                        content: '';
                        block-size: 2rem;
                        background-color: var(--label-bg);
                        color: var(--clr-inputs);
                        transform: translateY(-50%);
                        z-index: -1;
                        border-radius: var(--radius);
                    }

                    & textarea {
                        max-inline-size: 77vw;
                        inline-size: var(--100);
                    }
                }

                & input,
                & textarea {
                    max-inline-size: 75vw;
                    inline-size: var(--100);
                    background-color: transparent;
                    box-shadow: none;
                    border: 3px solid oklch(from var(--bg) 0.8 c h);
                    border-radius: var(--radius);
                    caret-color: var(--sky);
                    color: var(--clr-light-500);
                    font-size: clamp(var(--sm), 1.75vw, var(--h5));
                    outline: none;
                    margin-inline: none;
                    transition:
                        border-color 0.3s ease,
                        box-shadow 0.3s ease,
                        background-color 0.2s ease;

                    @media (width <= 768px) {
                        max-inline-size: 100vw;
                    }

                    &:focus {
                        outline: none;
                        border-color: var(--sky);
                        box-shadow: 0 0 0 2px var(--sky);
                    }

                    &:user-valid {
                        border-color: var(--clr-success-500);
                        box-shadow: 0 0 0 2px var(--clr-success-500);
                        background-color: hsla(120, 60%, 50%, 0.05);
                    }

                    &:user-invalid {
                        border-color: var(--clr-fail-500);
                        box-shadow: 0 0 0 2px var(--clr-fail-500);
                        background-color: hsla(0, 70%, 55%, 0.05);

                        @media (hover: hover) {
                            animation: wiggle 0.5s ease-out;
                        }
                    }

                    &:placeholder-shown:user-invalid {
                        @supports (color: oklch(from red 0 0 0)) {
                            border-color: oklch(from var(--fg) 0.3 c h)
                        }
                        box-shadow: none;
                        background-color: transparent;
                        animation: none;
                    }

                    &::placeholder {
                        color: var(--fg);
                        font-size: clamp(var(--sm), 1vw, var(--h5));
                        font-weight: 500;
                        opacity: 0.67;
                    }
                }

                & input:placeholder-shown {
                    letter-spacing: 1px;
                }

                &:is(input, textarea) {
                    inline-size: 100%;
                    max-inline-size: var(--input-cap);

                    @media (width <= 768px) {
                        max-inline-size: 97vw;
                    }
                }

                &:is(:has(#name), :has(#email)) input {
                    max-inline-size: 20ch;
                    inline-size: var(--100);

                    @media (width <= 990px) {
                        max-inline-size: 40ch;
                    }
                }

                &:has(#company) input {
                    max-inline-size: car(--input-cap);
                }

                &:is(:has(#company)) input,
                &:is(:has(#message)) textarea {
                    inline-size: var(--100);
                    max-inline-size: var(--100);
                    transform: none;
                }

                & textarea {
                    padding: var(--padding-button);
                    resize: vertical;
                    min-block-size: 150px;
                    field-sizing: content;
                    line-height: 1.2;

                    &:placeholder-shown {
                        letter-spacing: 0px;
                    }
                }

                &:has(input:user-valid) label,
                &:has(textarea:user-valid) label {
                    color: var(--clr-success-500);
                    font-weight: 600;
                }

                &:has(input:user-invalid:not(:placeholder-shown)) label,
                &:has(textarea:user-invalid:not(:placeholder-shown)) label {
                    color: var(--clr-fail-500);
                    font-weight: 600;
                }
            }

            & .submit-button {
                margin-top: 1.5em;
            }
        }
    }

    @keyframes wiggle {
        0% {
            rotate: 0deg;
            translate: 0 0;
        }
        25% {
            rotate: -2deg;
            translate: -5px 0;
        }
        80% {
            rotate: 2deg;
            translate: 5px 0;
        }
        100% {
            rotate: 0deg;
            translate: 0 0;
        }
    }
</style>
