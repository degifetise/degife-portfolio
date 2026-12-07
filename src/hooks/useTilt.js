import { useEffect } from "react";

export default function useTilt(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!root || !canHover.matches || reducedMotion.matches) return undefined;
    let activeElement = null;
    let frameId = 0;
    let rotateX = 0;
    let rotateY = 0;
    let highlightX = 50;
    let highlightY = 50;

    const handlePointerMove = (event) => {
      const element = event.target.closest("[data-cursor-tilt]");
      if (!element || !root.contains(element)) {
        if (activeElement) resetActiveElement();
        return;
      }

      if (activeElement && activeElement !== element) resetActiveElement();
      activeElement = element;

      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      // Scaling normalized coordinates by 12 caps rotation at six degrees.
      rotateX = (0.5 - y) * 12;
      rotateY = (x - 0.5) * 12;
      highlightX = x * 100;
      highlightY = y * 100;
      element.style.transition = "none";

      if (!frameId) {
        frameId = window.requestAnimationFrame(() => {
          if (activeElement) {
            activeElement.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            activeElement.style.setProperty("--card-mx", `${highlightX}%`);
            activeElement.style.setProperty("--card-my", `${highlightY}%`);
            activeElement.style.setProperty("--card-highlight-opacity", "1");
          }
          frameId = 0;
        });
      }
    };

    const resetActiveElement = () => {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      if (activeElement) {
        activeElement.style.transition = "transform 350ms ease";
        activeElement.style.transform =
          "perspective(900px) rotateX(0deg) rotateY(0deg)";
        activeElement.style.setProperty("--card-highlight-opacity", "0");
      }
      activeElement = null;
    };

    root.addEventListener("pointermove", handlePointerMove, { passive: true });
    root.addEventListener("pointerleave", resetActiveElement);

    return () => {
      root.removeEventListener("pointermove", handlePointerMove);
      root.removeEventListener("pointerleave", resetActiveElement);
      resetActiveElement();
      window.cancelAnimationFrame(frameId);
    };
  }, [rootRef]);
}
