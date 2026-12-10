import run from "aocrunner";
import { part1Tests, part2Tests } from "./testCases.js";
import { from2dPointString, to2dPointString } from "../utils/index.js";

const TIME_MAP: Record<string, number> = {
  "|": 2,
  "-": 3,
  "F": 5,
  "7": 7,
  "L": 11,
  "J": 13
}

const parseInput = (rawInput: string) => {
  return rawInput.split("\n").map(r => r.split(""))
};

const calculateMiliseconds = (board: string[][]): number => {
  let time = 0

  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      if (board[y][x] !== '.' && board[y][x] !== "#") {
        const positionFactor = 1 + (y) + (x * 1000)
        time += (TIME_MAP[board[y][x]] * positionFactor)
      }
    }
  }

  return time
}

const whatTraceCanGoHere = (board: string[][], position: { x: number, y: number }): keyof typeof TIME_MAP | null => {
  const top = board[position.y - 1]?.[position.x] ?? undefined
  const bottom = board[position.y + 1]?.[position.x] ?? undefined
  const left = board[position.y][position.x - 1] ?? undefined
  const right = board[position.y][position.x + 1] ?? undefined

  const isLeftBlocked = left === undefined || left === "#" || left === "7" || left === "J" || left === "|"
  const isRightBlocked = right === undefined || right === "#" || right === "F" || right === "L" || right === "|"
  const isTopBlocked = top === undefined || top === "#" || top === "J" || top === "L" || top === "-"
  const isBottomBlocked = bottom === undefined || bottom === "#" || bottom === "F" || bottom === "7" || bottom === "-"

  const isLeftConnectable = ["L", "F", "-"].includes(left)
  const isRightConnectable = ["J", "7", "-"].includes(right)
  const isTopConnectable = ["F", "7", "|"].includes(top)
  const isBottomConnectable = ["J", "L", "|"].includes(bottom)


  if (isLeftBlocked && isRightBlocked && !isTopBlocked && !isBottomBlocked) {
    return "|"
  } else if (isLeftBlocked && isTopBlocked && !isRightBlocked && !isBottomBlocked) {
    return "F"
  } else if (isLeftBlocked && isBottomBlocked && !isRightBlocked && !isTopBlocked) {
    return "L"
  } else if (isRightBlocked && isTopBlocked && !isLeftBlocked && !isBottomBlocked) {
    return "7"
  } else if (isRightBlocked && isBottomBlocked && !isLeftBlocked && !isTopBlocked) {
    return "J"
  } else if (isTopBlocked && isBottomBlocked && !isLeftBlocked && !isRightBlocked) {
    return "-"
  } else if (isTopConnectable && isBottomConnectable) {
    return "|"
  } else if (isLeftConnectable && isRightConnectable) {
    return "-"
  } else if (isLeftConnectable && isTopConnectable) {
    return "J"
  } else if (isLeftConnectable && isBottomConnectable) {
    return "7"
  } else if (isRightConnectable && isTopConnectable) {
    return "L"
  } else if (isRightConnectable && isBottomConnectable) {
    return "F"
  }

  return null
}

const placeTraces = (board: string[][]): number => {
  let numberOfTracesPlaced = 0

  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      if (board[y][x] === ".") {
        const traceToPlace = whatTraceCanGoHere(board, { x, y })

        if (traceToPlace !== null) {
          board[y][x] = traceToPlace

          numberOfTracesPlaced++
        }
      }
    }
  }

  return numberOfTracesPlaced
}

const part1 = (rawInput: string) => {
  const board = parseInput(rawInput);

  while (true) {
    const numPlaced = placeTraces(board)

    if (numPlaced === 0) {
      break
    }
  }

  return calculateMiliseconds(board).toString();
};

const getTraceNeighbors = (fromPosition: { x: number, y: number }, board: string[][]): { x: number, y: number }[] => {
  const neighbors: { x: number, y: number }[] = []

  if (board[fromPosition.y - 1]?.[fromPosition.x] === ".") neighbors.push({ x: fromPosition.x, y: fromPosition.y - 1 })
  if (board[fromPosition.y + 1]?.[fromPosition.x] === ".") neighbors.push({ x: fromPosition.x, y: fromPosition.y + 1 })
  if (board[fromPosition.y][fromPosition.x - 1] === ".") neighbors.push({ x: fromPosition.x - 1, y: fromPosition.y })
  if (board[fromPosition.y][fromPosition.x + 1] === ".") neighbors.push({ x: fromPosition.x + 1, y: fromPosition.y })

  return neighbors
}

const getAllTracesInGroup = (fromPosition: { x: number, y: number }, board: string[][]): Set<string> => {
  const queue = [fromPosition]
  const visited = new Set<string>()

  visited.add(to2dPointString(fromPosition.x, fromPosition.y))

  while (queue.length > 0) {
    const current = queue.shift()

    if (current === undefined) throw new Error("This should never happen")

    const neighbors = getTraceNeighbors(current, board)

    for (const n of neighbors) {
      const nString = to2dPointString(n.x, n.y)
      if (!visited.has(nString)) {
        visited.add(nString)
        queue.push(n)
      }
    }
  }

  return visited
}

const getAllTraceGroups = (board: string[][]): Set<string>[] => {
  const found = new Set<string>()
  const traceGroups: Set<string>[] = []

  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      if (board[y][x] === '.' && !found.has(to2dPointString(x, y))) {
        const traceGroup = getAllTracesInGroup({ x, y }, board)

        traceGroup.forEach(t => found.add(t))

        traceGroups.push(traceGroup)
      }
    }
  }

  return traceGroups
}

const calculateTraceTypesForGroup = (traceGroup: Set<string>, board: string[][]): Record<string, string> => {
  const nodes = Array.from(traceGroup).map(from2dPointString).map(s => {
    return { x: s[0], y: s[1] }
  })

  // TODO DFS TO FIND PATH AND RETURN IT
  return {}
}

const part2 = (rawInput: string) => {
  const board = parseInput(rawInput);

  while (true) {
    const numPlaced = placeTraces(board)

    if (numPlaced === 0) {
      break
    }
  }

  for (const r of board) {
    console.log(r.join(""))
  }

  // Now need to complete the circuit in the board

  const traceGroups = getAllTraceGroups(board)

  for (const group of traceGroups) {
    calculateTraceTypesForGroup(group, board)
  }

  return calculateMiliseconds(board).toString();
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
