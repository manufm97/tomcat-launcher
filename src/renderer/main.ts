// src/renderer/main.ts
// Punto de entrada: botones de accion y refresh inicial.

startBtn.addEventListener("click", () => {
  const name = select.value;
  if (name && !startBtn.disabled) {
    applyRunning(true);
    window.api.start(name);
  }
});

stopBtn.addEventListener("click", () => {
  const name = select.value;
  if (name && !stopBtn.disabled) {
    window.api.stop(name);
  }
});

clearBtn.addEventListener("click", () => window.api.clear());

cleanBtn.addEventListener("click", async () => {
  const name = select.value;
  if (!name || cleanBtn.disabled) return;
  // Bloquea Iniciar/Depurar mientras Maven compila para no solaparse sobre target/.
  cleanBtn.disabled = true;
  startBtn.disabled = true;
  debugBtn.disabled = true;
  try {
    const res = await window.api.cleanPackage(name);
    if (!res.ok && res.error) statusEl.textContent = res.error;
  } finally {
    applyRunning(isRunning);
  }
});

debugBtn.addEventListener("click", () => {
  const name = select.value;
  if (name && !debugBtn.disabled) {
    applyRunning(true);
    window.api.debug(name);
  }
});

refresh();
