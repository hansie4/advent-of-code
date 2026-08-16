import run from "aocrunner";
import { createHash } from "node:crypto";

const parseInput = (rawInput: string) => rawInput;

const findNumToGetHashWith = (
  startsWith: string,
  secretKey: string,
): number => {
  let currentNum = 0;
  let done = false;

  while (!done) {
    const hash = createHash("md5")
      .update(secretKey + currentNum)
      .digest("hex");

    if (hash.startsWith(startsWith)) {
      done = true;
    } else {
      currentNum++;
    }
  }

  return currentNum;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return findNumToGetHashWith("00000", input).toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return findNumToGetHashWith("000000", input).toString();
};

run({
  part1: {
    tests: [
      {
        input: `abcdef`,
        expected: "609043",
      },
      {
        input: `pqrstuv`,
        expected: "1048970",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
