import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";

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

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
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
  onlyTests: true,
});
