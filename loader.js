/* Heavenly Shares page loader */
(() => {
    const loader = document.getElementById("hsPageLoader");
    if (!loader) return;

    const minimumDisplayTime = 900;
    const startedAt = Date.now();
    let dismissed = false;

    function hideLoader() {
        if (dismissed) return;
        dismissed = true;

        const remaining = Math.max(0, minimumDisplayTime - (Date.now() - startedAt));
        window.setTimeout(() => {
            loader.classList.add("hs-loader-hidden");
            loader.setAttribute("aria-hidden", "true");
            window.setTimeout(() => loader.remove(), 850);
        }, remaining);
    }

    if (document.readyState === "complete") {
        hideLoader();
    } else {
        window.addEventListener("load", hideLoader, { once: true });
    }

    // Safety fallback for slow or blocked external resources.
    window.setTimeout(hideLoader, 8000);
})();
