import run from "aocrunner";
import { toCoordinateString } from "../utils/coorfinateUtil.js";

const parseInput = (rawInput: string) => rawInput;

const mapDirection = (direction: string): { x: number; y: number } => {
  if (direction === "^") {
    return { x: 0, y: 1 };
  } else if (direction === "v") {
    return { x: 0, y: -1 };
  } else if (direction === "<") {
    return { x: 1, y: 0 };
  } else {
    return { x: -1, y: 0 };
  }
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const housesVisited = new Set();

  let currentCoord = { x: 0, y: 0 };

  housesVisited.add(toCoordinateString(currentCoord.x, currentCoord.y));

  for (let i = 0; i < input.length; i++) {
    const direction = input[i];
    const updates = mapDirection(direction);

    currentCoord = {
      x: currentCoord.x + updates.x,
      y: currentCoord.y + updates.y,
    };

    housesVisited.add(toCoordinateString(currentCoord.x, currentCoord.y));
  }

  return housesVisited.size.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const santaLocations = new Set();
  const roboSantaLocations = new Set();

  let santaLocation = { x: 0, y: 0 };
  let roboSantaLocation = { x: 0, y: 0 };

  santaLocations.add(toCoordinateString(santaLocation.x, santaLocation.y));
  roboSantaLocations.add(
    toCoordinateString(roboSantaLocation.x, roboSantaLocation.y),
  );

  for (let i = 0; i < input.length; i++) {
    const direction = input[i];
    const updates = mapDirection(direction);

    if (i % 2 === 0) {
      // Santa
      santaLocation = {
        x: santaLocation.x + updates.x,
        y: santaLocation.y + updates.y,
      };

      santaLocations.add(toCoordinateString(santaLocation.x, santaLocation.y));
    } else {
      // Robo Santa
      roboSantaLocation = {
        x: roboSantaLocation.x + updates.x,
        y: roboSantaLocation.y + updates.y,
      };

      roboSantaLocations.add(
        toCoordinateString(roboSantaLocation.x, roboSantaLocation.y),
      );
    }
  }

  return new Set([...santaLocations, ...roboSantaLocations]).size.toString();
};

run({
  part1: {
    tests: [
      {
        input: `>`,
        expected: "1",
      },
      {
        input: `^>v<`,
        expected: "4",
      },
      {
        input: `^v^v^v^v^v`,
        expected: "2",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `^v`,
        expected: "3",
      },
      {
        input: `^>v<`,
        expected: "3",
      },
      {
        input: `^v^v^v^v^v`,
        expected: "11",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
