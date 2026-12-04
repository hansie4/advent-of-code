const grid = (input: string) => input.trim().replace(/^[ \t]+/gm, "");

export const part1Tests = [
  {
    input: grid(`
      #...#
      .....
      .....
      .....
      #...#
    `),
    expected: "1",
  },
  {
    input: grid(`
      .#..#
      .....
      .....
      .#..#
      .....
    `),
    expected: "1",
  },
  {
    input: grid(`
      .....
      .....
      .##..
      .##..
      .....
    `),
    expected: "1",
  },
  {
    input: grid(`
      #.###
      .##.#
      ##.##
      .#.#.
      .##.#
    `),
    expected: "1",
  },
  {
    input: grid(`
      #..#
      .##.
      .##.
      #..#
    `),
    expected: "2",
  },
  {
    input: grid(`
      #...#
      .....
      ..#.#
      .....
      #.#.#
    `),
    expected: "2",
  },
  {
    input: grid(`
      #...#..
      .......
      ..#...#
      .......
      #...#..
      .......
      ..#...#
    `),
    expected: "2",
  },
  {
    input: grid(`
      .##..
      .##.#
      .....
      #.##.
      ..##.
    `),
    expected: "2",
  },
  {
    input: grid(`
      #.#.#
      .....
      #.#.#
      .....
      #.#.#
    `),
    expected: "5",
  },
  {
    input: grid(`
      #####
      #####
      #####
      #####
      #####
    `),
    expected: "30",
  },
];

export const part2Tests = [
  {
    input: grid(`
      #...#
      .....
      .....
      .....
      #...#
    `),
    expected: "1",
  },
  {
    input: grid(`
      .#...
      ....#
      .....
      #....
      ...#.
    `),
    expected: "1",
  },
  {
    input: grid(`
      ..#..
      .....
      #...#
      .....
      ..#..
    `),
    expected: "1",
  },
  {
    input: grid(`
      ....#..
      .......
      #......
      .......
      ......#
      .......
      ..#....
    `),
    expected: "1",
  },
  {
    input: grid(`
      #..#..#
      .......
      .......
      #..#..#
      .......
      .......
      #..#..#
    `),
    expected: "6",
  },
  {
    input: grid(`
      ..#....
      ....#..
      .#....#
      ...#...
      #....#.
      ..#....
      ....#..
    `),
    expected: "6",
  },
  {
    input: grid(`
      #.###
      .##.#
      ##.##
      .#.#.
      .##.#
    `),
    expected: "5",
  },
  {
    input: grid(`
      #######
      #######
      #######
      #######
      #######
      #######
      #######
    `),
    expected: "196",
  },
];
