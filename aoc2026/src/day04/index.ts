import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";

const parseInput = (rawInput: string) => rawInput;

const getArrayChunks = (arr: string[], size: number): string[][] => {
  const chunks: string[][] = [];

  const numChunks = Math.ceil(arr.length / size);

  for (let c = 0; c < numChunks; c++) {
    if (c === numChunks - 1) {
      const lastChunk = arr.slice(c * size, arr.length);

      const numToAppend = size - lastChunk.length;

      for (let x = 0; x < numToAppend; x++) {
        lastChunk.push("?");
      }

      chunks.push(lastChunk);
    } else {
      chunks.push(arr.slice(c * size, (c + 1) * size));
    }
  }

  return chunks;
};

const validateChunks = (chunks: string[][]): boolean => {
  for (let i = 0; i < chunks[0].length; i++) {
    const thisIndexChars = new Set<string>();

    for (let c = 0; c < chunks.length; c++) {
      thisIndexChars.add(chunks[c][i]);
    }

    if (thisIndexChars.has("?")) {
      if (thisIndexChars.size > 2) return false;
    } else {
      if (thisIndexChars.size > 1) return false;
    }
  }

  return true;
};

const getSmallestBarcodeSize = (barcode: string[]): number => {
  for (let s = 1; s <= barcode.length; s++) {
    if (validateChunks(getArrayChunks(barcode, s))) return s;
  }

  throw new Error("Answer not found");
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput).split("\n");

  let totalNumberOfInstructions = 0;

  input.forEach((barcode) => {
    totalNumberOfInstructions += getSmallestBarcodeSize(barcode.split(""));
  });

  return totalNumberOfInstructions.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput).split("\n").join("").split("");

  return getSmallestBarcodeSize(input).toString();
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
