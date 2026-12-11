import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";
import { from2dPointString, to2dPointString } from "../utils/index.js";

const DIRECTIONS = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
];

const parseInput = (rawInput: string) => {
  const lines = rawInput.split("\n");

  const grids = [];

  let currentGrid: string[][] = [];

  for (const l of lines) {
    if (l == "") {
      grids.push(currentGrid);
      currentGrid = [];
    } else {
      currentGrid.push(l.split(""));
    }
  }

  grids.push(currentGrid);

  return grids;
};

const getPositions = (
  char: string,
  grid: string[][],
): { x: number; y: number }[] => {
  const positions: { x: number; y: number }[] = [];

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === char) positions.push({ x, y });
    }
  }

  return positions;
};

const constructMapFromCoords = (
  grid: string[][],
  defaultValue: any,
): Record<string, any> => {
  const map: Record<string, any> = {};

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      map[to2dPointString(x, y)] = defaultValue;
    }
  }

  return map;
};

const getNeighbors = (node: string, grid: string[][]): string[] => {
  const [x, y] = from2dPointString(node);

  const neighborNodes: string[] = [];

  DIRECTIONS.forEach((direction) => {
    const nX = x + direction.x;
    const nY = y + direction.y;

    if (grid[nY][nX] === "." || grid[nY][nX] === "S") {
      neighborNodes.push(to2dPointString(nX, nY));
    }
  });

  return neighborNodes;
};

const getDistancesForRobotToShelter = (
  robotPosition: string,
  grid: string[][],
) => {
  const distances = constructMapFromCoords(grid, Infinity);
  const prev = constructMapFromCoords(grid, undefined);

  distances[robotPosition] = 0;

  const queue: { priority: number; value: string }[] = [];
  queue.push({ priority: 0, value: robotPosition });

  while (queue.length > 0) {
    const current = queue.sort((a, b) => b.priority - a.priority).pop();

    if (!current?.value) throw new Error("Invalid node");

    const neighbors = getNeighbors(current?.value, grid);

    for (const neighbor of neighbors) {
      const newDist = distances[current.value] + 1;

      if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
        prev[neighbor] = current.value;

        const neighborInQueue = queue.find((v) => {
          const [nX, nY] = from2dPointString(neighbor);
          const [x, y] = from2dPointString(v.value);
          return x === nX && y === nY;
        });

        if (neighborInQueue) {
          neighborInQueue.priority = newDist;
        } else {
          queue.push({ priority: newDist, value: neighbor });
        }
      }
    }
  }

  return { prev, distances };
};

const getInstructionCountForGrid = (grid: string[][]) => {
  const robots = getPositions("@", grid);
  const shelters = getPositions("S", grid);

  let instructionCount = 0;

  for (const robot of robots) {
    const { prev, distances } = getDistancesForRobotToShelter(
      to2dPointString(robot.x, robot.y),
      grid,
    );

    for (const shelter of shelters) {
      const distanceFromRobotToShelter =
        distances[to2dPointString(shelter.x, shelter.y)];

      if (distanceFromRobotToShelter !== Infinity) {
        instructionCount += distanceFromRobotToShelter;
      }
    }
  }

  return instructionCount;
};

const part1 = (rawInput: string) => {
  const grids = parseInput(rawInput);

  let answer = 1;

  for (const grid of grids) {
    answer *= getInstructionCountForGrid(grid);
  }

  return answer.toString();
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
  onlyTests: false,
});
