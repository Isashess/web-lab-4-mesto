function showInputError(form, input, settings) {
  input.classList.add(settings.inputErrorClass);
  const error = form.querySelector(`#${input.id}-error`);
  error.textContent = input.validationMessage;
  error.classList.add(settings.errorClass);
}

function hideInputError(form, input, settings) {
  input.classList.remove(settings.inputErrorClass);
  const error = form.querySelector(`#${input.id}-error`);
  error.textContent = "";
  error.classList.remove(settings.errorClass);
}

function checkInputValidity(form, input, settings) {
  input.setCustomValidity(input.validity.patternMismatch ? input.dataset.errorMessage : "");
  if (input.validity.valid) {
    hideInputError(form, input, settings);
  } else {
    showInputError(form, input, settings);
  }
}

function hasInvalidInput(inputs) {
  return inputs.some((input) => !input.validity.valid);
}

function disableSubmitButton(button, settings) {
  button.disabled = true;
  button.classList.add(settings.inactiveButtonClass);
}

function enableSubmitButton(button, settings) {
  button.disabled = false;
  button.classList.remove(settings.inactiveButtonClass);
}

function toggleButtonState(inputs, button, settings) {
  const hasChanges = inputs.some((input) => input.value !== input.dataset.initialValue);
  if (!hasChanges || hasInvalidInput(inputs) || button.form.dataset.submitting === "true") {
    disableSubmitButton(button, settings);
  } else {
    enableSubmitButton(button, settings);
  }
}

function setEventListeners(form, settings) {
  const inputs = [...form.querySelectorAll(settings.inputSelector)];
  const button = form.querySelector(settings.submitButtonSelector);
  if (!button || !inputs.length) return;
  clearValidation(form, settings);
  for (const input of inputs) {
    input.addEventListener("input", () => {
      checkInputValidity(form, input, settings);
      toggleButtonState(inputs, button, settings);
    });
  }
}

export function clearValidation(form, settings) {
  const button = form.querySelector(settings.submitButtonSelector);
  for (const input of form.querySelectorAll(settings.inputSelector)) {
    input.dataset.initialValue = input.value;
    input.setCustomValidity("");
    hideInputError(form, input, settings);
  }
  disableSubmitButton(button, settings);
}

export function enableValidation(settings) {
  for (const form of document.querySelectorAll(settings.formSelector)) {
    setEventListeners(form, settings);
  }
}
