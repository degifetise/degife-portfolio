import { useEffect } from "react";

export default function useMagnetic(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!root || !canHover.matches || reducedMotion.matches) return undefined;
    let activeElement = null;
    let frameId = 0;
    let offsetX = 0;
    let offsetY = 0;

    const handlePointerMove = (event) => {
      const element = event.target.closest("button, [data-cursor-magnetic]");
      if (!element || !root.contains(element)) {
        if (activeElement) resetActiveElement();
        return;
      }

      if (activeElement && activeElement !== element) resetActiveElement();
      activeElement = element;

      const bounds = element.getBoundingClientRect();
      const deltaX = event.clientX - (bounds.left + bounds.width / 2);
      const deltaY = event.clientY - (bounds.top + bounds.height / 2);
      const distance = Math.hypot(deltaX, deltaY) || 1;
      // Keep the button's total offset within an eight-pixel radius.
      const strength = Math.min(1, 8 / distance);
      offsetX = deltaX * strength;
      offsetY = deltaY * strength;
      element.style.transition = "none";

      if (!frameId) {
        frameId = window.requestAnimationFrame(() => {
          if (activeElement) {
            activeElement.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
          }
          frameId = 0;
        });
      }
    };

    const resetActiveElement = () => {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      if (activeElement) {
        activeElement.style.transition =
          "transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1)";
        activeElement.style.transform = "translate3d(0, 0, 0)";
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
