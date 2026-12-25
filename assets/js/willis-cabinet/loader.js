// Fetches the 3D viewer when its figure comes near the screen. Without WebGL the picture stays.
for (const host of document.querySelectorAll('[data-willis-cabinet]')) {
    const seen = new IntersectionObserver(async entries => {
        if (!entries.some(e => e.isIntersecting)) return;
        seen.disconnect();
        try { host.cabinet = (await import(host.dataset.viewer)).mount(host); } catch (error) { console.warn('The 3D cabinet could not start:', error); host.classList.add('is-static'); }
    }, { rootMargin: '300px' });
    seen.observe(host);
}
