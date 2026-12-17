// Вариант 12. Возвращаем функцию отмены для закрытия окна.
export function startSaving(button, onComplete) {
  const label = button.textContent;
  button.textContent = "Сохранение...";
  button.disabled = true;
  button.setAttribute("aria-busy", "true");

  function restore() {
    button.textContent = label;
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }

  const timer = setTimeout(() => {
    restore();
    onComplete();
  }, 1500);

  return () => {
    clearTimeout(timer);
    restore();
  };
}