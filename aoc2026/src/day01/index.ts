import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";

const parseInput = (rawInput: string) => rawInput.split("\n");

const getNumberCountMap = (nums: string[]) => {
  const counts: Record<string, number> = {};

  nums.forEach((n) => {
    if (counts[n]) {
      counts[n] = counts[n] + 1;
    } else {
      counts[n] = 1;
    }
  });

  return counts;
};

const sortNumberCountRecords = (counts: Record<number, number>) => {
  return Object.keys(counts)
    .map(Number)
    .map((k) => [k, counts[k]])
    .sort((a, b) => b[1] - a[1]);
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const counts = getNumberCountMap(input);
  const sortedCounts = sortNumberCountRecords(counts);

  let answer = 1;

  for (let x = 0; x < 3; x++) {
    answer *= sortedCounts[x][0];
  }

  return answer.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const counts = getNumberCountMap(input);
  const sortedCounts = sortNumberCountRecords(counts);

  let answer = 1;

  for (let x = 0; x < 3; x++) {
    answer *= sortedCounts[sortedCounts.length - 1 - x][0];
  }

  return answer.toString();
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
