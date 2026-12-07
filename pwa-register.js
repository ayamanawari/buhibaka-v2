if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Buhibaka service worker registration failed:", error);
    });
  });
}

const confirmationDialog = document.createElement("dialog");
confirmationDialog.className = "buhibaka-confirm-dialog";
confirmationDialog.setAttribute("aria-labelledby", "buhibaka-confirm-title");
confirmationDialog.innerHTML = `
  <div class="buhibaka-confirm-content">
    <h2 id="buhibaka-confirm-title"></h2>
    <p class="buhibaka-confirm-message"></p>
    <div class="buhibaka-confirm-actions">
      <button class="buhibaka-confirm-no" type="button">No</button>
      <button class="buhibaka-confirm-yes" type="button">Yes</button>
    </div>
  </div>
`;
document.body.append(confirmationDialog);

const confirmationMessage = confirmationDialog.querySelector(
  ".buhibaka-confirm-message",
);
const confirmationNoButton = confirmationDialog.querySelector(
  ".buhibaka-confirm-no",
);
const confirmationYesButton = confirmationDialog.querySelector(
  ".buhibaka-confirm-yes",
);

function askForConfirmation(message, confirmLabel) {
  if (typeof confirmationDialog.showModal !== "function") {
    return Promise.resolve(window.confirm(message));
  }

  confirmationDialog.querySelector("h2").textContent = message;
  confirmationMessage.textContent = "";
  confirmationYesButton.textContent = confirmLabel;

  return new Promise((resolve) => {
    const finish = (confirmed) => {
      confirmationDialog.close();
      resolve(confirmed);
    };

    confirmationNoButton.onclick = () => finish(false);
    confirmationYesButton.onclick = () => finish(true);
    confirmationDialog.oncancel = (event) => {
      event.preventDefault();
      finish(false);
    };

    confirmationDialog.showModal();
  });
}

window.confirmLogout = function (event) {
  if (event) event.preventDefault();

  askForConfirmation(
    "Are you sure you want to log out?",
    "Yes, log out",
  ).then((confirmed) => {
    if (!confirmed) return;
    if (typeof window.handleLogout !== "function") {
      console.error("Buhibaka logout handler is not available.");
      return;
    }
    window.handleLogout();
  });

  return false;
};

const isInstalledPwa =
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;

if (isInstalledPwa) {
  const currentUrl = window.location.href;
  const exitGuardState = { buhibakaExitGuard: true };
  window.history.pushState(exitGuardState, "", currentUrl);

  window.addEventListener("popstate", () => {
    askForConfirmation(
      "Are you sure you want to exit Buhibaka?",
      "Yes, exit",
    ).then((confirmed) => {
      if (!confirmed) {
        window.history.pushState(exitGuardState, "", currentUrl);
        return;
      }

      window.history.back();
    });
  });
}
