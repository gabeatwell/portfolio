const c = 'src/lib/components';
const t = 'src/lib/threejs';

export const experimentPaths: Record<string, string> = {
    'headshot-hero': `${c}/landing/hero-section/HeadshotHero.svelte`,
    'hero-video': `${c}/experiments/hero-video/HeroVideo.svelte`,
    'vertical-stretch': `${c}/experiments/stretch/VerticalStretch.svelte`,
    'mobile-video': `${c}/experiments/hero-video/MobileVideoFrame.svelte`,
    'new-nav': `${c}/experiments/navigation/NewNav.svelte`,
    'image-zoom': `${c}/experiments/image-zoom/ImageZoom.svelte`,
    'vertical-text': `${c}/experiments/vertical-text/VerticalText.svelte`,
    'dialog-vt': `${c}/experiments/DialogVT.svelte`,
    'expanding-bottom-nav': `${c}/experiments/expanding-bottom-nav/ExpandingBottomNav.svelte`,
};

export const threePaths: Record<string, string> = {
    PictureParticles: `${t}/particles/PictureParticles.svelte`,
    HeroCanvas: `${t}/hero/HeroCanvas.svelte`,
    Environment: `${t}/environment/Environment.svelte`,
    PostProcess: `${t}/post-processing/PostProcess.svelte`,
    Loader: `${t}/loader/Loader.svelte`,
    killgrid: `${t}/killgrid/Killgrid.svelte`,
    Carousel: `${t}/image-carousel/ImageCarousel.svelte`,
};
