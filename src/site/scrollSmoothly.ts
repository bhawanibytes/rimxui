/** For a link to a section of the same page: the page moves there instead of jumping. */
export function scrollSmoothly() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { style } = document.documentElement;
  style.scrollBehavior = "smooth";
  // Off again at once afterwards, because opening another page should jump
  setTimeout(() => (style.scrollBehavior = ""), 300);
}
