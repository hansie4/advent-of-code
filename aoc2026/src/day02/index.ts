import run from "aocrunner";

const STARTING_WAYPOINT = "r";

const DISTANCE_MAP: Record<string, Record<string, number>> = {
  r: {
    r: 6,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  },
  o: {
    r: 5,
    o: 6,
    y: 1,
    g: 2,
    b: 3,
    v: 4,
  },
  y: {
    r: 4,
    o: 5,
    y: 6,
    g: 1,
    b: 2,
    v: 3,
  },
  g: {
    r: 3,
    o: 4,
    y: 5,
    g: 6,
    b: 1,
    v: 2,
  },
  b: {
    r: 2,
    o: 3,
    y: 4,
    g: 5,
    b: 6,
    v: 1,
  },
  v: {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
  },
};

const PT2_PRIORITIES = {
  r: ["r", "v", "b", "g", "y", "o"],
  o: ["o", "r", "v", "b", "g", "y"],
  y: ["y", "o", "r", "v", "b", "g"],
  g: ["g", "y", "o", "r", "v", "b"],
  b: ["b", "g", "y", "o", "r", "v"],
  v: ["v", "b", "g", "y", "o", "r"],
};

const parseInput = (rawInput: string) => rawInput;

const getInstructionCountMap = (instructions: string) => {
  const instructionMap: Record<string, number> = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };

  for (let i = 0; i < instructions.length; i++) {
    const waypoint: string = instructions[i];
    instructionMap[waypoint] = instructionMap[waypoint] + 1;
  }

  return instructionMap;
};

const isWaypointAvailable = (instructionCountMap: Record<string, number>) => {
  return (
    Object.values(instructionCountMap).reduce((prev, curr) => prev + curr, 0) >
    0
  );
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  let currentWaypoint: string = STARTING_WAYPOINT;
  let distance = 0;

  for (let i = 0; i < input.length; i++) {
    const nextWaypoint: string = input[i];

    distance += DISTANCE_MAP[currentWaypoint][nextWaypoint];

    currentWaypoint = nextWaypoint;
  }

  return distance.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const instructionCounts = getInstructionCountMap(input);

  let currentWaypoint: string = STARTING_WAYPOINT;
  let distance = 0;

  while (isWaypointAvailable(instructionCounts)) {
    // Figure out which waypoints are available
    const availableWaypoints: string[] = [];
    Object.entries(instructionCounts).forEach((entry) => {
      if (entry[1] > 0) availableWaypoints.push(entry[0]);
    });

    // Figure out which of the available waypoints would be best to use
    let maxDist = 0;
    let nextWaypoint = "";
    availableWaypoints.forEach((waypoint) => {
      const dist = DISTANCE_MAP[currentWaypoint][waypoint];

      if (dist > maxDist) {
        maxDist = dist;
        nextWaypoint = waypoint;
      }
    });

    // Update the distance, current waypoint, and instructionCounts
    distance += maxDist;
    currentWaypoint = nextWaypoint;
    instructionCounts[nextWaypoint] = instructionCounts[nextWaypoint] - 1;
  }

  return distance.toString();
};

run({
  part1: {
    tests: [
      {
        input: `roygbv`,
        expected: "11",
      },
      {
        input: `vbgyor`,
        expected: "30",
      },
      {
        input: `vvvvvv`,
        expected: "35",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `vrvbvg`,
        expected: "33",
      },
      {
        input: `groovyyoyo`,
        expected: "55",
      },
      {
        input: `roygbvroygbvroygbv`,
        expected: "103",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
