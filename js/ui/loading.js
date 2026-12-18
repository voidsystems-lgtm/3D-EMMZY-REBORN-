export function setLoadingProgress(percent, message) {
  const progress = document.querySelector("#loading-progress");
  const number = document.querySelector("#loading-percent");
  const label = document.querySelector("#loading-message");
  if (progress) progress.style.width = `${Math.max(0, Math.min(100, percent))}%`;
  if (number) number.textContent = `${Math.round(percent)}%`;
  if (label) label.textContent = message;
}
