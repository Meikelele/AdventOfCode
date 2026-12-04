import { readFileSync } from "node:fs";
import { countSquares } from "./solution";

const input = readFileSync("day-03/input.txt", "utf8").trim();

const result = countSquares(input);

console.log("Result >>> ", result);
