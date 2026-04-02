import { renderColumn } from "./Column";

export const renderBoard = (state) => {
  const board = document.createElement("div");
  board.className = "board";

  state.columns.forEach((column) => {
    const columnElement = renderColumn(column);
    columnElement.className = "column";
    board.append(columnElement);
  });

  return board;
};
