import { removeCard } from "./storage";

export const createCard = (card, columnId) => {
  const cardElement = document.createElement("div");
  cardElement.classList.add("card");
  cardElement.draggable = true;
  cardElement.dataset.id = card.id;

  const cardText = document.createElement("span");
  cardText.classList.add("card-text");
  cardText.textContent = card.text;

  const deleteButton = document.createElement("span");
  deleteButton.classList.add("card-remove");
  deleteButton.textContent = "✕";
  deleteButton.style.display = "none";

  cardElement.addEventListener(
    "mouseenter",
    () => (deleteButton.style.display = "inline"),
  );
  cardElement.addEventListener(
    "mouseleave",
    () => (deleteButton.style.display = "none"),
  );

  deleteButton.addEventListener("click", () => {
    removeCard(columnId, card.id);
    cardElement.remove();
  });

  cardElement.append(cardText, deleteButton);

  return cardElement;
};
