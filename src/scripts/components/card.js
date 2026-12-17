const template = document.querySelector("#card-template").content;

function getTemplate() {
  return template.querySelector(".card").cloneNode(true);
}

function likeCard(button, count) {
  const active = button.classList.toggle("card__like-button_is-active");
  button.setAttribute("aria-pressed", String(active));
  count.textContent = active ? "1" : "0";
}

function deleteCard(card) {
  card.remove();
}

export function createCard(data, onPreview) {
  const card = getTemplate();
  const image = card.querySelector(".card__image");
  const like = card.querySelector(".card__like-button");
  const count = card.querySelector(".card__like-count");
  const remove = card.querySelector(".card__control-button_type_delete");

  image.src = data.link;
  image.alt = data.name;
  card.querySelector(".card__title").textContent = data.name;
  count.textContent = "0";
  like.setAttribute("aria-pressed", "false");
  like.addEventListener("click", () => likeCard(like, count));
  remove.addEventListener("click", () => deleteCard(card));
  image.addEventListener("click", () => onPreview(data));
  return card;
}