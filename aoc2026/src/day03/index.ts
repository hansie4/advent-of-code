import run from "aocrunner";
import { from2dPointString, to2dPointString } from "../utils/index.js";

const parseInput = (rawInput: string) => rawInput.split("\n");

const getCornerSet = (inputRows: string[]): Set<string> => {
  const corners = new Set<string>();

  for (let y = 0; y < inputRows.length; y++) {
    const row = inputRows[y];
    for (let x = 0; x < row.length; x++) {
      if (row.charAt(x) === "#") {
        corners.add(to2dPointString(x, y));
      }
    }
  }

  return corners;
};

const isSquareComplete = (
  topPoint1: { x: number; y: number },
  topPoint2: { x: number; y: number },
  cornerSet: Set<string>,
): boolean => {
  if (topPoint1.y !== topPoint2.y) throw new Error("Invalid top points");
  if (topPoint1.x >= topPoint2.x)
    throw new Error("First top point must be before second");

  const sideLength = topPoint2.x - topPoint1.x;

  const bottomPoint1 = to2dPointString(topPoint1.x, topPoint1.y + sideLength);
  const bottomPoint2 = to2dPointString(topPoint2.x, topPoint2.y + sideLength);

  if (cornerSet.has(bottomPoint1) && cornerSet.has(bottomPoint2)) return true;

  return false;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const corners = getCornerSet(input);

  let squareCount = 0;

  for (let y = 0; y < input.length; y++) {
    const row = input[y];
    for (let x1 = 0; x1 < row.length - 1; x1++) {
      for (let x2 = x1 + 1; x2 < row.length; x2++) {
        if (row[x1] === "#" && row[x2] === "#") {
          const p1 = { x: x1, y: y };
          const p2 = { x: x2, y: y };
          if (isSquareComplete(p1, p2, corners)) squareCount++;
        }
      }
    }
  }

  return squareCount.toString();
};

const getPointsThatCompleteTheSquare = (
  topLeftCorner: string,
  topRightCorner: string,
): string[] => {
  const topLeft = from2dPointString(topLeftCorner);
  const topRight = from2dPointString(topRightCorner);

  const diff = [topRight[0] - topLeft[0], topRight[1] - topLeft[1]];

  const bottomLeft = [topLeft[0] - diff[1], topLeft[1] + diff[0]];
  const bottomRight = [topRight[0] - diff[1], topRight[1] + diff[0]];

  return [
    to2dPointString(bottomLeft[0], bottomLeft[1]),
    to2dPointString(bottomRight[0], bottomRight[1]),
  ];
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const corners = getCornerSet(input);

  let squareCount = 0;

  for (let y1 = 0; y1 < input.length - 1; y1++) {
    const row1 = input[y1];
    for (let x1 = 0; x1 < row1.length - 1; x1++) {
      for (let y2 = y1; y2 < input.length; y2++) {
        const row2 = input[y2];
        for (let x2 = x1 + 1; x2 < row2.length; x2++) {
          if (row1[x1] === "#" && row2[x2] === "#") {
            const topLeftCorner = to2dPointString(x1, y1);
            const topRightCorner = to2dPointString(x2, y2);

            const pointsToCheck = getPointsThatCompleteTheSquare(
              topLeftCorner,
              topRightCorner,
            );

            const bottomLeftCorner = pointsToCheck[0];
            const bottomRightCorner = pointsToCheck[1];

            if (corners.has(bottomLeftCorner) && corners.has(bottomRightCorner))
              squareCount++;
          }
        }
      }
    }
  }

  return squareCount.toString();
};

run({
  part1: {
    tests: [
      {
        input: `#...#
.....
.....
.....
#...#`,
        expected: "1",
      },
      {
        input: `.#..#
.....
.....
.#..#
.....`,
        expected: "1",
      },
      {
        input: `.....
.....
.##..
.##..
.....`,
        expected: "1",
      },
      {
        input: `#.###
.##.#
##.##
.#.#.
.##.#`,
        expected: "1",
      },
      {
        input: `#..#
.##.
.##.
#..#`,
        expected: "2",
      },
      {
        input: `#...#
.....
..#.#
.....
#.#.#`,
        expected: "2",
      },
      {
        input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
        expected: "2",
      },
      {
        input: `.##..
.##.#
.....
#.##.
..##.`,
        expected: "2",
      },
      {
        input: `#.#.#
.....
#.#.#
.....
#.#.#`,
        expected: "5",
      },
      {
        input: `#####
#####
#####
#####
#####`,
        expected: "30",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `#...#
.....
.....
.....
#...#`,
        expected: "1",
      },
      {
        input: `.#...
....#
.....
#....
...#.`,
        expected: "1",
      },
      {
        input: `..#..
.....
#...#
.....
..#..`,
        expected: "1",
      },
      {
        input: `....#..
.......
#......
.......
......#
.......
..#....`,
        expected: "1",
      },
      {
        input: `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
        expected: "6",
      },
      {
        input: `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
        expected: "6",
      },
      {
        input: `#.###
.##.#
##.##
.#.#.
.##.#`,
        expected: "5",
      },
      {
        input: `#######
#######
#######
#######
#######
#######
#######`,
        expected: "196",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
