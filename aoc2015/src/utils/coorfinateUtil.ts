export const toCoordinateString = (
  x: number,
  y: number,
  z?: number,
): string => {
  return z === undefined ? `${x},${y}` : `${x},${y},${z}`;
};

export const fromCoordinateString = (
  s: string,
): { x: number; y: number; z?: number } => {
  const coords: number[] = s.split(",").map((x) => Number(x));

  return coords.length === 2
    ? { x: coords[0], y: coords[1] }
    : { x: coords[0], y: coords[1], z: coords[2] };
};
