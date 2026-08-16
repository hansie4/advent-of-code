import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const getAmountOfWrappingPaperNeeded = (dimensionString: string): number => {
  const dimensions = dimensionString.split("x").map((x) => Number(x));
  const l = dimensions[0];
  const w = dimensions[1];
  const h = dimensions[2];

  const s1 = 2 * l * w;
  const s2 = 2 * w * h;
  const s3 = 2 * h * l;

  const extra = Math.min(s1, s2, s3) / 2;

  const area = s1 + s2 + s3 + extra;

  return area;
};

const getAmountOfRibbenNeeded = (dimensionString: string): number => {
  const dimensions = dimensionString.split("x").map((x) => Number(x));
  const l = dimensions[0];
  const w = dimensions[1];
  const h = dimensions[2];

  const largestDimension = Math.max(l, w, h);

  const bowLength = l * w * h;

  const ribbenNeeded = 2 * l + 2 * w + 2 * h - 2 * largestDimension + bowLength;

  return ribbenNeeded;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  let totalArea = 0;

  input
    .split("\n")
    .forEach(
      (dimensionString: string) =>
        (totalArea += getAmountOfWrappingPaperNeeded(dimensionString)),
    );

  return totalArea.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  let totalRibben = 0;

  input
    .split("\n")
    .forEach(
      (dimensionString: string) =>
        (totalRibben += getAmountOfRibbenNeeded(dimensionString)),
    );

  return totalRibben.toString();
};

run({
  part1: {
    tests: [
      {
        input: `2x3x4`,
        expected: "58",
      },
      {
        input: `1x1x10`,
        expected: "43",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `2x3x4`,
        expected: "34",
      },
      {
        input: `1x1x10`,
        expected: "14",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
