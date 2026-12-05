import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";
import { BaseN } from "js-combinatorics";

const parseInput = (rawInput: string) =>
  rawInput.split(" ").map((e) => e.slice(1, -1));

enum InstructionType {
  APPEND,
  MULTIPLY,
  DIVIDE,
  REPLACE,
  OCTAL,
  BACKSPACE,
}

type Instruction = {
  type: InstructionType;
  originalString: string;
  value: number | undefined;
  replacementValue: number | undefined;
};

const stringToInstruction = (instructionString: string): Instruction => {
  if (instructionString === "bksp")
    return {
      type: InstructionType.BACKSPACE,
      originalString: instructionString,
      value: undefined,
      replacementValue: undefined,
    };
  if (instructionString === "oct")
    return {
      type: InstructionType.OCTAL,
      originalString: instructionString,
      value: undefined,
      replacementValue: undefined,
    };
  if (instructionString.includes("*"))
    return {
      type: InstructionType.MULTIPLY,
      originalString: instructionString,
      value: Number(instructionString.slice(1)),
      replacementValue: undefined,
    };
  if (instructionString.includes("/"))
    return {
      type: InstructionType.DIVIDE,
      originalString: instructionString,
      value: Number(instructionString.slice(1)),
      replacementValue: undefined,
    };
  if (instructionString.includes("->")) {
    const nums = instructionString.split("->").map(Number);

    return {
      type: InstructionType.REPLACE,
      originalString: instructionString,
      value: nums[0],
      replacementValue: nums[1],
    };
  }
  return {
    type: InstructionType.APPEND,
    originalString: instructionString,
    value: Number(instructionString),
    replacementValue: undefined,
  };
};

const applyButtonPress = (
  beginingValue: number,
  instruction: Instruction,
): number => {
  if (instruction.type === InstructionType.APPEND) {
    return Number(beginingValue.toString() + instruction.value?.toString());
  }
  if (instruction.type === InstructionType.OCTAL) {
    return Number(beginingValue.toString(8));
  }
  if (instruction.type === InstructionType.BACKSPACE) {
    if (beginingValue < 10) return 0;
    return Math.floor(beginingValue / 10);
  }

  if (instruction.value === undefined) throw new Error("Value 1 undefined");

  if (instruction.type === InstructionType.MULTIPLY) {
    return beginingValue * instruction.value;
  }
  if (instruction.type === InstructionType.DIVIDE) {
    return Math.floor(beginingValue / instruction.value);
  }

  if (instruction.replacementValue === undefined)
    throw new Error("Value 2 undefined");

  if (instruction.type === InstructionType.REPLACE) {
    return Number(
      beginingValue
        .toString()
        .replaceAll(
          instruction.value.toString(),
          instruction.replacementValue.toString(),
        ),
    );
  }

  throw new Error("Invalid InstructionType");
};

const applyButtonSequence = (
  beginingValue: number,
  instructions: Instruction[],
): number => {
  let currentValue = beginingValue;

  for (let i in instructions) {
    currentValue = applyButtonPress(currentValue, instructions[i]);
  }

  if (currentValue === 91) {
    console.log(`${beginingValue} | ${instructions}`);
    console.log(instructions);
  }

  return currentValue;
};

const getUniqueValues = (
  instructions: Instruction[],
  maxNumberOfInstructions: number,
): Set<number> => {
  const nums = new Set<number>();
  nums.add(0);

  for (let x = 1; x <= maxNumberOfInstructions; x++) {
    const perms = [...new BaseN(instructions, x)];

    const values = perms.map((p) => applyButtonSequence(0, p));

    for (let v in values) {
      nums.add(values[v]);
    }
  }

  return nums;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const instructions = input.map(stringToInstruction);

  const uniqueValuesReached = getUniqueValues(instructions, 3);

  const sum = Array.from(uniqueValuesReached).reduce((p, c) => p + c, 0);

  return sum.toString();
};

const getUniqueValuesPt2 = (
  instrunctionSet: Instruction[],
  beginingValue: number,
  maxValue: number = 9999,
): Set<number> => {
  const stack = [beginingValue];
  const uniqueValues = new Set<number>();

  while (stack.length > 0) {
    const value = stack.pop();

    if (value === undefined) throw new Error("Empty stack in while loop");

    uniqueValues.add(value);

    for (const i of instrunctionSet) {
      const nextValue = applyButtonPress(value, i);

      if (
        nextValue !== 0 &&
        nextValue <= maxValue &&
        !uniqueValues.has(nextValue)
      ) {
        stack.push(nextValue);
      }
    }
  }

  return uniqueValues;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const instructions = input.map(stringToInstruction);

  const uniqueValuesReached = getUniqueValuesPt2(instructions, 0);

  const sum = Array.from(uniqueValuesReached).reduce((p, c) => p + c, 0);

  return sum.toString();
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
