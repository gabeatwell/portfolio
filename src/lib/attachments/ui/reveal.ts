import type { Attachment } from 'svelte/attachments';

/**
 * Sets data-reveal="waiting" on the node, then "in" once it scrolls into view.
 * Without JS, or with reduced motion, nothing is set and content stays visible.
 */
export const reveal: Attachment<HTMLElement> = (node) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    node.dataset.reveal = 'waiting';

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (!entry.isIntersecting) return;
            node.dataset.reveal = 'in';
            observer.disconnect();
        },
        { rootMargin: '0px 0px -15% 0px' },
    );

    observer.observe(node);

    return () => observer.disconnect();
};
