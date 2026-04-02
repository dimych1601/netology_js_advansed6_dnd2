import { initState, getState } from "./storage";
import { renderBoard } from "./Board";
import { initDnD } from "./dnd";

const container = document.querySelector(".container");

initState();
container.replaceChildren(renderBoard(getState()));

initDnD();
