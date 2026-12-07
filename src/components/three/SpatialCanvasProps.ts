/** Props contract for SpatialCanvas, importable without pulling in three. */
export type SpatialCanvasProps = {
  /** "high" = desktop quality; "low" = reduced geometry on mobile. */
  quality?: "high" | "low";
};
