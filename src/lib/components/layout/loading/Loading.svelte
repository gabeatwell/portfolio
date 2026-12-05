<script lang="ts">
    import { fade } from 'svelte/transition';
    import CircularLoadingBar from './CircularLoadingBar.svelte';
    // import LoadingSkeleton from './LoadingSkeleton.svelte';
    // import LoadingBar from './LoadingBar.svelte';
</script>

<div class="loading-wrapper" transition:fade={{ duration: 250 }}>
    <!-- <LoadingSkeleton /> -->
    <!-- <LoadingBar /> -->
    <CircularLoadingBar />
</div>

<style>
    .loading-wrapper {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 100%;
        height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        background: var(--bg);
        opacity: 1;
    }
</style>
