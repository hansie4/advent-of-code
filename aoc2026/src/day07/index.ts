import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";
import { to2dPointString } from "../utils/index.js";

enum Actions {
  BETWEEN,
  AT,
  OFFSET,
}

type TreeNode = {
  value: string;
  children: TreeNode[];
  position: { x: number; y: number } | null;
};

const parseInput = (rawInput: string) => rawInput.split("\n");

const constructCoordinateMap = (
  lines: string[],
): Record<
  string,
  {
    action: Actions;
    value:
      | { x: number; y: number }
      | string[]
      | { offset: { x: number; y: number }; from: string };
  }
> => {
  const map: Record<
    string,
    {
      action: Actions;
      value:
        | { x: number; y: number }
        | string[]
        | { offset: { x: number; y: number }; from: string };
    }
  > = {};

  for (const line of lines) {
    const s = line.split(" ");

    if (line.includes("between")) {
      map[s[0]] = {
        action: Actions.BETWEEN,
        value: [s[3], s[5]],
      };
    } else if (line.includes("is at")) {
      const nums = s[3].split(",").map(Number);

      map[s[0]] = {
        action: Actions.AT,
        value: { x: nums[0], y: nums[1] },
      };
    } else {
      const offsetArray = s[2].split(",").map(Number);
      const offset = { x: offsetArray[0], y: offsetArray[1] };
      const from = s[4];

      map[s[0]] = {
        action: Actions.OFFSET,
        value: {
          offset,
          from,
        },
      };
    }
  }

  return map;
};

const applyOffset = (
  p1: { x: number; y: number },
  offset: { x: number; y: number },
): { x: number; y: number } => {
  return { x: p1.x + offset.x, y: p1.y + offset.y };
};

const getCoordsBetweenTwoPoints = (
  p1: { x: number; y: number },
  p2: { x: number; y: number },
): { x: number; y: number } => {
  return { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
};

const getCoord = (
  value: string,
  coordinateMap: Record<
    string,
    {
      action: Actions;
      value:
        | { x: number; y: number }
        | string[]
        | { offset: { x: number; y: number }; from: string };
    }
  >,
): { x: number; y: number } => {
  const a = coordinateMap[value];
  const action = a.action;

  if (action === Actions.AT) {
    return a.value as { x: number; y: number };
  } else if (action === Actions.BETWEEN) {
    const v1 = (a.value as string[])[0];
    const v2 = (a.value as string[])[1];

    const p1 = getCoord(v1, coordinateMap);
    const p2 = getCoord(v2, coordinateMap);

    return getCoordsBetweenTwoPoints(p1, p2);
  } else {
    const v1 = (a.value as { offset: { x: number; y: number }; from: string })
      .from;
    const offset = (
      a.value as { offset: { x: number; y: number }; from: string }
    ).offset;

    return applyOffset(getCoord(v1, coordinateMap), offset);
  }
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const coordinateMap = constructCoordinateMap(input);

  const shovelCoords = getCoord("SHOVEL", coordinateMap);

  return to2dPointString(shovelCoords.x, shovelCoords.y);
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
