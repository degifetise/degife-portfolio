import { useEffect } from "react";

export default function useSpotlight(rootRef) {
  useEffect(() => {
    const element = rootRef.current;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!element || !canHover.matches || reducedMotion.matches) return undefined;

    let frameId = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const animate = () => {
      // Lerp pointer coordinates directly into CSS variables without React renders.
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      element.style.setProperty("--mx", `${x}px`);
      element.style.setProperty("--my", `${y}px`);

      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        frameId = 0;
      }
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      element.style.setProperty("--spotlight-opacity", "1");

      if (!frameId) frameId = window.requestAnimationFrame(animate);
    };

    const handlePointerLeave = () => {
      element.style.setProperty("--spotlight-opacity", "0");
    };

    element.addEventListener("pointermove", handlePointerMove, { passive: true });
    element.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
      window.cancelAnimationFrame(frameId);
    };
  }, [rootRef]);
}
