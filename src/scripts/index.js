import { initialCards } from "./cards.js";
import { createCard } from "./components/card.js";
import { startSaving } from "./components/loadingState.js";
import { enableValidation, clearValidation } from "./components/validation.js";
import {
  openModalWindow, closeModalWindow, setCloseModalWindowEventListeners,
} from "./components/modal.js";

const settings = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const list = document.querySelector(".places__list");
const title = document.querySelector(".profile__title");
const description = document.querySelector(".profile__description");
const avatar = document.querySelector(".profile__image");
const profileForm = document.forms["edit-profile"];
const cardForm = document.forms["new-place"];
const avatarForm = document.forms["edit-avatar"];
const avatarInput = avatarForm.elements["user-avatar"];
const saveButton = avatarForm.querySelector(settings.submitButtonSelector);
const preview = document.querySelector(".popup_type_image");
const photo = preview.querySelector(".popup__image");
const caption = preview.querySelector(".popup__caption");

function showPhoto(data) {
  photo.src = data.link;
  photo.alt = data.name;
  caption.textContent = data.name;
  openModalWindow(preview);
}

function openForm(form) {
  clearValidation(form, settings);
  openModalWindow(form.closest(".popup"));
}

function finishForm(form) {
  form.reset();
  clearValidation(form, settings);
  closeModalWindow(form.closest(".popup"));
}

// Обработчики устанавливаются один раз.
document.querySelectorAll(".popup").forEach(setCloseModalWindowEventListeners);
enableValidation(settings);
initialCards.forEach((card) => list.append(createCard(card, showPhoto)));

document.querySelector(".profile__edit-button").addEventListener("click", () => {
  profileForm.elements["user-name"].value = title.textContent;
  profileForm.elements["user-description"].value = description.textContent;
  openForm(profileForm);
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!profileForm.checkValidity()) return;
  title.textContent = profileForm.elements["user-name"].value;
  description.textContent = profileForm.elements["user-description"].value;
  finishForm(profileForm);
});

document.querySelector(".profile__add-button").addEventListener("click", () => {
  cardForm.reset();
  openForm(cardForm);
});

cardForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!cardForm.checkValidity()) return;
  const name = cardForm.elements["place-name"].value;
  const link = cardForm.elements["place-link"].value;
  list.prepend(createCard({ name, link }, showPhoto));
  finishForm(cardForm);
});

avatar.addEventListener("click", () => {
  avatarForm.reset();
  openForm(avatarForm);
});

// Закрытие окна до окончания таймера отменяет сохранение.
let cancelSaving;
avatarForm.closest(".popup").addEventListener("popupclose", () => {
  if (cancelSaving) cancelSaving();
  cancelSaving = null;
  avatarInput.readOnly = false;
});

avatarForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (saveButton.disabled || !avatarForm.checkValidity()) return;
  const link = avatarInput.value;
  avatarInput.readOnly = true;
  cancelSaving = startSaving(saveButton, () => {
    cancelSaving = null;
    avatarInput.readOnly = false;
    avatar.style.backgroundImage = `url(${JSON.stringify(link)})`;
    finishForm(avatarForm);
  });
});