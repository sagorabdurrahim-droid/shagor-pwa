
let deferredPrompt;

const installBtn = document.getElementById("installBtn");
const installStatus = document.getElementById("installStatus");

if (installBtn) {
  installBtn.hidden = true;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installBtn.hidden = false;

    if (installStatus) {
      installStatus.textContent = "SHAGOR App is ready to install!";
    }
  });

  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) {
      if (installStatus) {
        installStatus.textContent =
          "Install prompt unavailable. Please use Chrome menu > Install SHAGOR.";
      }
      return;
    }

    deferredPrompt.prompt();

    const result = await deferredPrompt.userChoice;

    if (installStatus) {
      installStatus.textContent =
        result.outcome === "accepted"
          ? "SHAGOR installation accepted!"
          : "Installation cancelled.";
    }

    deferredPrompt = null;
    installBtn.hidden = true;
  });
}

window.addEventListener("appinstalled", () => {
  if (installBtn) installBtn.hidden = true;
  if (installStatus) {
    installStatus.textContent = "SHAGOR App installed successfully!";
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(reg => console.log("SERVICE WORKER REGISTERED:", reg.scope))
      .catch(err => console.error("SERVICE WORKER ERROR:", err));
  });
}
