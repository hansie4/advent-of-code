import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  let currentFloor = 0;

  for (let x = 0; x < input.length; x++) {
    const char = input[x];

    if (char === "(") {
      currentFloor++;
    } else {
      currentFloor--;
    }
  }

  return currentFloor.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  let currentFloor = 0;

  for (let x = 0; x < input.length; x++) {
    const char = input[x];

    if (char === "(") {
      currentFloor++;
    } else {
      currentFloor--;
    }

    if (currentFloor === -1) {
      return (x + 1).toString();
    }
  }

  return;
};

run({
  part1: {
    tests: [
      {
        input: `(())`,
        expected: "0",
      },
      {
        input: `()()`,
        expected: "0",
      },
      {
        input: `(((`,
        expected: "3",
      },
      {
        input: `(()(()(`,
        expected: "3",
      },
      {
        input: `))(((((`,
        expected: "3",
      },
      {
        input: `())`,
        expected: "-1",
      },
      {
        input: `))(`,
        expected: "-1",
      },
      {
        input: `)))`,
        expected: "-3",
      },
      {
        input: `)())())`,
        expected: "-3",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `)`,
        expected: "1",
      },
      {
        input: `()())`,
        expected: "5",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
