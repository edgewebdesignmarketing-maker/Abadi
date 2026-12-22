/**
 * Brings `[data-reveal]` elements in as they are scrolled to. Only what is still below the screen gets hidden,
 * and only once this runs, so the page is complete without JavaScript or motion.
 */
export function revealOnScroll() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, boundingClientRect, target } of entries) {
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        (target as HTMLElement).dataset.reveal = "in";
        observer.unobserve(target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
    if (element.getBoundingClientRect().top < innerHeight) continue;
    element.dataset.reveal = "wait";
    observer.observe(element);
  }
  return () => observer.disconnect();
}
