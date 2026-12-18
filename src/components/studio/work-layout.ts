export interface Cell {
  column: number;
  row: number;
  width: number;
  height: number;
}

/** The reference's rhythm: s = one cell, t = two rows, w = two columns. */
const RHYTHM = "stsssww" + "sswssww";

/**
 * Packs any number of tiles into an asymmetric grid with no holes, so a
 * filtered selection keeps the same editorial feel as the full set.
 */
export function packGrid(count: number, columns: number): Cell[] {
  const taken = new Set<string>();
  const isFree = (column: number, row: number) =>
    column < columns && !taken.has(`${column}:${row}`);
  const take = ({ column, row, width, height }: Cell) => {
    for (let x = column; x < column + width; x += 1) {
      for (let y = row; y < row + height; y += 1) taken.add(`${x}:${y}`);
    }
  };

  const cells: Cell[] = [];
  for (let index = 0; index < count; index += 1) {
    const shape = RHYTHM[index % RHYTHM.length];
    let row = 0;
    let column = 0;
    while (!isFree(column, row)) {
      column += 1;
      if (column >= columns) {
        column = 0;
        row += 1;
      }
    }
    const cell: Cell = {
      column,
      row,
      // A wide tile narrows rather than leaving a gap behind it.
      width: shape === "w" && isFree(column + 1, row) ? 2 : 1,
      height: shape === "t" && count >= 4 ? 2 : 1,
    };
    take(cell);
    cells.push(cell);
  }

  const rows = Math.max(0, ...cells.map((cell) => cell.row + cell.height));
  const span = (start: number, length: number) =>
    Array.from({ length }, (_, offset) => start + offset);

  // Stretch into any space left at the end: sideways first, then downwards.
  cells.forEach((cell) => {
    while (
      span(cell.row, cell.height).every((y) => isFree(cell.column + cell.width, y))
    ) {
      take({ ...cell, column: cell.column + cell.width, width: 1 });
      cell.width += 1;
    }
  });
  cells.forEach((cell) => {
    while (
      cell.row + cell.height < rows &&
      span(cell.column, cell.width).every((x) => isFree(x, cell.row + cell.height))
    ) {
      take({ ...cell, row: cell.row + cell.height, height: 1 });
      cell.height += 1;
    }
  });

  return cells;
}
