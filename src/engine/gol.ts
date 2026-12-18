/*
 * Author: Luke Benjamin May
 * Website: lukemay.com
 *
 * Copyright © 2025-2026 Luke B. May. All rights reserved.
 *
 * This is part of my personal portfolio.
 * No permission is granted to copy, modify, distribute, or use this code.
 */
export type Board = Array<Array<boolean>>;

const getCell = (board: Board, row: number, col: number): boolean => {
  return board[row]?.[col] ?? false;
};

const setCell = (board: Board, row: number, col: number, alive: boolean): void => {
  const line = board[row];
  if (line === undefined) return;
  line[col] = alive;
};

export const initEmptyBoard = (rows: number, cols: number): Board => {
  return Array.from({ length: rows }, () => Array(cols).fill(false));
};

export const calculateNextState = (board: Board): Board => {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const nextBoard = initEmptyBoard(rows, cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const prevR = (r + rows - 1) % rows;
      const nextR = (r + 1) % rows;
      const prevC = (c + cols - 1) % cols;
      const nextC = (c + 1) % cols;

      const livingNeighbors = [
        getCell(board, prevR, prevC),
        getCell(board, prevR, c),
        getCell(board, prevR, nextC),
        getCell(board, r, prevC),
        // self is not a neighbor
        getCell(board, r, nextC),
        getCell(board, nextR, prevC),
        getCell(board, nextR, c),
        getCell(board, nextR, nextC),
      ].reduce((acc, val) => {
        return acc + (val ? 1 : 0);
      }, 0);

      // Underpopulation: Any live cell with fewer than 2 live neighbors dies (as if by loneliness).
      // Survival: Any live cell with exactly 2 or 3 live neighbors remains alive.
      // Overpopulation: Any live cell with more than 3 live neighbors dies (as if by overcrowding).
      // Reproduction: Any dead cell with exactly 3 live neighbors becomes alive (as if by birth).
      if (livingNeighbors < 2) {
        setCell(nextBoard, r, c, false);
      } else if (livingNeighbors > 3) {
        setCell(nextBoard, r, c, false);
      } else if (livingNeighbors === 2) {
        setCell(nextBoard, r, c, getCell(board, r, c));
      } else if (livingNeighbors === 3) {
        setCell(nextBoard, r, c, true);
      }
    }
  }
  return nextBoard;
};

export default {
  initEmptyBoard,
  calculateNextState,
};

