import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function useSmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis = null;

    const initializeLenis = () => {
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }

      if (reducedMotion.matches) return;

      lenis = new Lenis({
        autoRaf: true,

        duration: 1.1,

        easing: (t) => 1 - Math.pow(1 - t, 4),

        smoothWheel: true,

        wheelMultiplier: 0.9,

        syncTouch: false,

        infinite: false,

        orientation: "vertical",

        gestureOrientation: "vertical",

        anchors: false,
      });
    };

    initializeLenis();

    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    let frame;

    const restore = () => {
      const id = window.location.hash.slice(1) || "home";
      const section = document.getElementById(id);
      if (!section) return;
      const destination = id === "home" ? 0 : section;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(destination, { immediate: true, force: true });
      } else {
        section.scrollIntoView({ behavior: "instant" });
      }
      window.dispatchEvent(new Event("portfolio-navigation-end"));
    };

    const scheduleRestore = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(restore);
    };

    const handleAnchorClick = (event) => {
      if (!lenis || event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor || anchor.hasAttribute("download")) return;
      const id = anchor.hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      cancelAnimationFrame(frame);
      if (window.location.hash !== anchor.hash) {
        window.history.pushState(null, "", anchor.hash);
      }
      window.dispatchEvent(new CustomEvent("portfolio-navigation", { detail: { id } }));
      // Lenis reads scroll-padding-top from the root for element targets.
      lenis.scrollTo(id === "home" ? 0 : target, {
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        onComplete: () => {
          window.dispatchEvent(new Event("portfolio-navigation-end"));
        },
      });
    };

    scheduleRestore();
    window.addEventListener("popstate", scheduleRestore);
    document.addEventListener("click", handleAnchorClick);
    reducedMotion.addEventListener("change", initializeLenis);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", scheduleRestore);
      document.removeEventListener("click", handleAnchorClick);
      reducedMotion.removeEventListener("change", initializeLenis);
      window.history.scrollRestoration = previousRestoration;
      lenis?.destroy();
    };
  }, []);
}
