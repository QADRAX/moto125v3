import type { ShowcaseColumn, ShowcaseSlide } from "./ShowcaseRow.type.js";

/**
 * The slide on show, the one leaving and the next, already loading. The rest
 * stay out, so a long gallery costs nothing.
 */
export function slidesAround({
  slides,
  current,
}: ShowcaseColumn): { slide: ShowcaseSlide; shown: boolean }[] {
  const { length } = slides;
  return slides.flatMap((slide, i) => {
    const step = (i - current + length) % length;
    return step <= 1 || step === length - 1
      ? [{ slide, shown: step === 0 }]
      : [];
  });
}
