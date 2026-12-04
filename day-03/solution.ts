import { parse } from "path/win32";

enum ForestCell {
  TREE = "#",
  GROUND = ".",
}

type Point = {
  readonly x: number;
  readonly y: number;
};

type Forest = {
  readonly grid: string[];
  readonly width: number;
  readonly height: number;
};

type Square = {
  origin: Point;
  sideLength: number;
};

function isValidSquare(forest: Forest, square: Square): boolean {
  const { origin, sideLength } = square;
  const { x, y } = origin;

  if (sideLength <= 0) {
    return false;
  }

  const isWithinVerticalBounds: boolean = y + sideLength <= forest.height - 1;

  if (!isWithinVerticalBounds) {
    return false;
  }

  const potentialBottomLeftTree: string = forest.grid[y + sideLength][x];

  const potentialBottomRightTree: string =
    forest.grid[y + sideLength][x + sideLength];

  const potentialUpperRightTree: string = forest.grid[y][x + sideLength];
  const potentialUpperLeftTree: string = forest.grid[y][x];

  return (
    potentialBottomLeftTree === ForestCell.TREE &&
    potentialBottomRightTree === ForestCell.TREE &&
    potentialUpperRightTree === ForestCell.TREE &&
    potentialUpperLeftTree === ForestCell.TREE
  );
}

function countSquaresFromPoint(forest: Forest, origin: Point): number {
  const { grid } = forest;
  const { x, y } = origin;
  let squareCount = 0;

  for (let i = x + 1; i < forest.width; i++) {
    if (grid[y][i] === ForestCell.TREE) {
      let sideLength = i - x;

      const square: Square = {
        origin,
        sideLength,
      };

      if (isValidSquare(forest, square)) {
        squareCount++;
      }
    }
  }

  return squareCount;
}

function parseForest(input: string): Forest {
  const grid = input
    .trim()
    .split(/\r?\n/)
    .map((row) => row.trim());

  const width = grid[0].length;
  const height = grid.length;

  return {
    grid,
    width,
    height,
  };
}

export function countSquares(input: string): number {
  const forest: Forest = parseForest(input);
  const { grid, width, height } = forest;

  let squareCount: number = 0;

  for (let y = 0; y < height - 1; y++) {
    for (let x = 0; x < width - 1; x++) {
      if (grid[y][x] !== ForestCell.TREE) {
        continue;
      }

      const origin: Point = {
        x,
        y,
      };

      squareCount += countSquaresFromPoint(forest, origin);
    }
  }

  return squareCount;
}
