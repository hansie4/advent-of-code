import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";
import { printGrid } from "../utils/index.js";

// const KNOWN_VALUES = {
//   "1": { x: 11, y: 20 },
//   "2": { x: 10, y: 22 },
//   "3": { x: 12, y: 20 },
// }

// const SEARCH_VALUE = "7"

const KNOWN_VALUES = {
  "1": { x: 47, y: 30 },
  "2": { x: 29, y: 59 },
  "3": { x: 56, y: 35 },
};

const SEARCH_VALUE = "2026";

const parseInput = (rawInput: string) => rawInput.split("\n");

const constructNeighborMap = (lines: string[]): Record<string, Set<string>> => {
  const neighborMap: Record<string, Set<string>> = {};

  for (const l of lines) {
    const split = l.split("-");
    const n1 = split[0];
    const nX = split[1].split(",");

    for (const n of nX) {
      if (neighborMap[n1] === undefined) neighborMap[n1] = new Set();
      if (neighborMap[n] === undefined) neighborMap[n] = new Set();

      neighborMap[n1].add(n);
      neighborMap[n].add(n1);
    }
  }

  return neighborMap;
};

const getCorners = (neighborMap: Record<string, Set<string>>): string[] => {
  const corners: string[] = [];

  for (const k of Object.keys(neighborMap)) {
    if (neighborMap[k].size === 2) corners.push(k);
  }

  return corners;
};

const getDistancesFromCornerToAllPoints = (
  corner: string,
  neighborMap: Record<string, Set<string>>,
) => {
  const queue: { value: string; distance: number }[] = [
    { value: corner, distance: 0 },
  ];
  const visited = new Set();
  const dist: Record<string, number> = {};

  visited.add(corner);

  while (queue.length > 0) {
    const currentNode = queue.shift();

    if (currentNode === undefined) throw new Error("This should never happen");

    const currentValue = currentNode.value;
    const currentDistance = currentNode.distance;

    dist[currentValue] = currentDistance;

    const neighbors = neighborMap[currentValue];

    for (const n of neighbors) {
      if (!visited.has(n)) {
        visited.add(n);
        queue.push({
          value: n,
          distance: currentDistance + 1,
        });
      }
    }
  }

  return dist;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const neighborMap = constructNeighborMap(input);
  const corners = getCorners(neighborMap);
  const nodes = Object.keys(neighborMap);

  const distancesMap: Record<string, Record<string, number>> = {};

  for (const c of corners) {
    distancesMap[c] = getDistancesFromCornerToAllPoints(c, neighborMap);
  }

  let centerNode = "";

  // Figure out which node has the same distance to all corners
  for (const n of nodes) {
    const distToCorner0 = distancesMap[corners[0]][n];
    const distToCorner1 = distancesMap[corners[1]][n];
    const distToCorner2 = distancesMap[corners[2]][n];
    const distToCorner3 = distancesMap[corners[3]][n];

    if (
      distToCorner0 === distToCorner1 &&
      distToCorner0 === distToCorner2 &&
      distToCorner0 === distToCorner3
    ) {
      centerNode = n;
      break;
    }
  }

  return centerNode;
};

const getCornerCombos = (
  corners: string[],
  neighborMap: Record<string, Set<string>>,
): string[][] => {
  if (corners.length !== 4) throw new Error("How do you not have 4 corners?");

  const cornerDistanceMap: Record<string, Record<string, number>> = {};
  for (const corner of corners) {
    cornerDistanceMap[corner] = getDistancesFromCornerToAllPoints(
      corner,
      neighborMap,
    );
  }

  const distances = getDistancesFromCornerToAllPoints(corners[0], neighborMap);
  let cornerDistance = 0;
  for (const c of corners) {
    cornerDistance += distances[c];
  }
  cornerDistance /= 4;

  const combos = [];

  for (const c1 of corners) {
    for (const c2 of corners) {
      if (c1 !== c2 && cornerDistanceMap[c1][c2] === cornerDistance) {
        combos.push([c1, c2]);
      }
    }
  }

  return combos;
};

const constructRow = (
  neighborMap: Record<string, Set<string>>,
  corner1: string,
  corner2: string,
): string[] => {
  const queue: string[] = [];
  const parents: Record<string, string> = {};

  queue.push(corner1);
  parents[corner1] = "";

  while (queue.length > 0) {
    const current = queue.shift();
    if (current === undefined) throw new Error("This should never happen");

    if (current === corner2) {
      break;
    }

    const neighbors = neighborMap[current];

    for (const neighbor of neighbors) {
      if (parents[neighbor] === undefined) {
        parents[neighbor] = current;
        queue.push(neighbor);
      }
    }
  }

  const path: string[] = [];
  let current = corner2;

  while (current !== "") {
    path.push(current);
    current = parents[current];
  }

  return path.reverse();
};

const constructGrid = (
  neighborMap: Record<string, Set<string>>,
  corner1: string,
  corner2: string,
): string[][] => {
  const placed = new Set<string>();

  let c1 = corner1;
  let c2 = corner2;
  const grid: string[][] = [];

  while (placed.size < Object.keys(neighborMap).length) {
    const newRow = constructRow(neighborMap, c1, c2);

    grid.push(newRow);

    for (const v of newRow) placed.add(v);

    c1 = [...neighborMap[c1]].find((v) => !placed.has(v)) as string;
    c2 = [...neighborMap[c2]].find((v) => !placed.has(v)) as string;
  }

  return grid;
};

const findValueInGrid = (
  grid: string[][],
  value: string,
): { x: number; y: number } => {
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      if (row[x] === value) {
        return { x, y: grid.length - y - 1 };
      }
    }
  }

  throw new Error("Value not found");
};

const doMyPointsMatchKnown = (
  knownPoints: Record<string, { x: number; y: number }>,
  myPoints: Record<string, { x: number; y: number }>,
): boolean => {
  const diff_known_v1_v2 = `${knownPoints["1"].x - knownPoints["2"].x},${
    knownPoints["1"].y - knownPoints["2"].y
  }`;
  const diff_known_v1_v3 = `${knownPoints["1"].x - knownPoints["3"].x},${
    knownPoints["1"].y - knownPoints["3"].y
  }`;
  const diff_known_v2_v3 = `${knownPoints["2"].x - knownPoints["3"].x},${
    knownPoints["2"].y - knownPoints["3"].y
  }`;

  const diff_mine_v1_v2 = `${myPoints["1"].x - myPoints["2"].x},${
    myPoints["1"].y - myPoints["2"].y
  }`;
  const diff_mine_v1_v3 = `${myPoints["1"].x - myPoints["3"].x},${
    myPoints["1"].y - myPoints["3"].y
  }`;
  const diff_mine_v2_v3 = `${myPoints["2"].x - myPoints["3"].x},${
    myPoints["2"].y - myPoints["3"].y
  }`;

  return (
    diff_known_v1_v2 === diff_mine_v1_v2 &&
    diff_known_v1_v3 === diff_mine_v1_v3 &&
    diff_known_v2_v3 === diff_mine_v2_v3
  );
};

const validateGrid = (
  grid: string[][],
  knownPoints: Record<string, { x: number; y: number }>,
): { x: number; y: number } | null => {
  const locationsInMyGrid: Record<string, { x: number; y: number }> = {};

  const knownValues = new Set(Object.keys(knownPoints));

  for (const v of knownValues) {
    locationsInMyGrid[v] = findValueInGrid(grid, v);
  }

  if (doMyPointsMatchKnown(knownPoints, locationsInMyGrid)) {
    const diffX = knownPoints["1"].x - locationsInMyGrid["1"].x;
    const diffY = knownPoints["1"].y - locationsInMyGrid["1"].y;
    return { x: diffX, y: diffY };
  } else {
    return null;
  }
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const neighborMap = constructNeighborMap(input);
  const corners = getCorners(neighborMap);

  const cornerCombos = getCornerCombos(corners, neighborMap);

  let location = "";

  for (const combo of cornerCombos) {
    const c1 = combo[0];
    const c2 = combo[1];

    const grid = constructGrid(neighborMap, c1, c2);

    const offset = validateGrid(grid, KNOWN_VALUES);

    if (offset !== null) {
      const myLocation = findValueInGrid(grid, SEARCH_VALUE);

      location = `${myLocation.x + offset.x},${myLocation.y + offset.y}`;
      break;
    }
  }

  return location;
};

run({
  part1: {
    tests: part1Tests,
    solution: part1,
  },
  part2: {
    tests: part2Tests,
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
