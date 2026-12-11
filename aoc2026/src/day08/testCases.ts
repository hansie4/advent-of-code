import { grid } from "../utils/index.js";

export const part1Tests = [
  {
    input: grid(`
      Seed: abcde
      Password start: 60
      Password length: 8
    `),
    expected: "dceacbed",
  },
];

export const part2Tests = [
  {
    input: grid(`
      Seed: abcde
      Password start: 60
      Password length: 8
    `),
    expected: "edebcaac",
  },
];
