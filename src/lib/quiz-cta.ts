export function shouldShowStickyCta(comparisonBottom: number, finalTop: number, finalBottom: number, viewportHeight: number) {
  const passedComparison = comparisonBottom <= 0;
  const finalButtonVisible = finalTop < viewportHeight && finalBottom > 0;
  return passedComparison && !finalButtonVisible;
}