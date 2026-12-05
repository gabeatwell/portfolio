import { getContext, setContext, tick } from 'svelte';
import { afterNavigate, beforeNavigate } from '$app/navigation';
import { browser } from '$app/env';

const PAGE_KEY = Symbol('loading');

export interface LoadingContext {
    isLoaded: boolean;
    readonly announcement: string;
    announce(message: string, duration?: number): void;
}

export function createLoadingContext(): LoadingContext {
    let isLoaded = $state<boolean>(false);
    let announcement = $state<string>('');
    let failsafe: ReturnType<typeof setTimeout> | undefined;

    function armFailsafe(ms = 3000) {
        if (!browser) return;
        clearTimeout(failsafe);
        failsafe = setTimeout(() => {
            isLoaded = true;
        }, ms);
    }

    function reveal() {
        clearTimeout(failsafe);
        isLoaded = true;
    }

    const context: LoadingContext = {
        get isLoaded() {
            return isLoaded;
        },
        set isLoaded(v: boolean) {
            isLoaded = v;
        },
        get announcement() {
            return announcement;
        },
        announce(message: string, duration: number = 2000) {
            announcement = message;
            if (duration > 0)
                setTimeout(() => {
                    announcement = '';
                }, duration);
        },
    };

    setContext(PAGE_KEY, context);

    if (browser) {
        armFailsafe(); // covers the very first load

        beforeNavigate(() => {
            isLoaded = false;
            armFailsafe(); // re-arm the cap on EVERY navigation
        });

        afterNavigate(async ({ shallow }) => {
            if (shallow) {
                reveal();
                return;
            } // don't strand shallow updates
            const fontsReady = document.fonts?.ready ?? Promise.resolve();
            await Promise.race([
                Promise.all([fontsReady, tick()]),
                new Promise((r) => setTimeout(r, 1200)),
            ]);
            reveal();
        });
    }

    return context;
}

export function useLoading(): LoadingContext {
    const ctx = getContext<LoadingContext>(PAGE_KEY);
    if (!ctx) throw new Error('No loading context found…');
    return ctx;
}
