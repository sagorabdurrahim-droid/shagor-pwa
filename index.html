if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then((reg) => console.log("Service Worker registered:", reg.scope))
      .catch((err) => console.error("Service Worker registration failed:", err));
  });
}

let deferredPrompt = null;
const installBtn = document.getElementById("installBtn");

if (installBtn) {
  installBtn.hidden = false;
  installBtn.style.display = "inline-block";
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  if (installBtn) {
    installBtn.hidden = false;
    installBtn.style.display = "inline-block";
  }
});

installBtn?.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log("Install outcome:", outcome);
    deferredPrompt = null;
  } else {
    alert(
      "অ্যাপটি ইনস্টল করতে ব্রাউজারের মেনু (⋮ বা Share) থেকে 'Install App' অথবা 'Add to Home Screen' সিলেক্ট করুন।"
    );
  }
});

window.addEventListener("appinstalled", () => {
  deferredPrompt = null;
  console.log("SHAGOR Online Shop installed!");
});
