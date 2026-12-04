let deferredPrompt;const installBtn=document.getElementById('installBtn');window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredPrompt=event;installBtn.hidden=false});installBtn.addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true});window.addEventListener('appinstalled',()=>{installBtn.hidden=true});if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));}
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
const installStatus = document.getElementById("installStatus");

function setStatus(msg) {
  if (installStatus) {
    installStatus.textContent = msg;
  }
}

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
}

if (installBtn) {
  installBtn.hidden = false;
  installBtn.style.display = "inline-flex";
  if (isStandalone()) {
    setStatus("SHAGOR Online Shop ইতিমধ্যে অ্যাপ হিসেবে চালু আছে।");
  }
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  if (installBtn) {
    installBtn.hidden = false;
    installBtn.style.display = "inline-flex";
  }
  setStatus("ইনস্টল করতে INSTALL APP বাটনে চাপুন।");
});

installBtn?.addEventListener("click", async () => {
  if (isStandalone()) {
    setStatus("অ্যাপটি ইতিমধ্যে ইনস্টল করা আছে।");
    return;
  }

  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (outcome === "accepted") {
      setStatus("অ্যাপটি ইনস্টল হচ্ছে...");
    } else {
      setStatus("ইনস্টল বাতিল করা হয়েছে। প্রয়োজনে আবার চেষ্টা করুন।");
    }
    return;
  }

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS) {
    setStatus("Safari-এর Share (↑) বাটনে চেপে 'Add to Home Screen' সিলেক্ট করুন।");
  } else {
    setStatus(
      "ব্রাউজারের মেনু (⋮) থেকে 'Install app' বা 'Add to Home screen' সিলেক্ট করুন।"
    );
  }
});

window.addEventListener("appinstalled", () => {
  deferredPrompt = null;
  setStatus("SHAGOR Online Shop সফলভাবে ইনস্টল হয়েছে!");
});
