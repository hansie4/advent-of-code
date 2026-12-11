import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";
import { writeFileSync } from "fs";

const parseInput = (rawInput: string) => {
  const lines = rawInput.split("\n");
  const seed = lines[0].substring(6);
  const start = Number(lines[1].substring(16));
  const length = Number(lines[2].substring(17));

  return {
    seed,
    start,
    length,
  };
};

const buildStringToLength = (seed: string, length: number) => {
  let builtString = seed;

  let n = 0;

  while (builtString.length < length) {
    const stringToAdd = builtString.substring(n, n + (n + 1));

    builtString = builtString + stringToAdd.split("").reverse().join("");

    n++;
  }

  return builtString;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const processedString = buildStringToLength(
    input.seed,
    input.start + input.length,
  );

  const answerStart = input.start - 1;

  return processedString.substring(answerStart, answerStart + input.length);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const processedString = buildStringToLength(input.seed, 500);

  writeFileSync("./output.txt", processedString);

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
