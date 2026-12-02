(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var backdrop = document.getElementById("modal-backdrop");
    var modals = {};
    var activeModalId = null;

    document
      .querySelectorAll('#modal-backdrop > [id$="-modal"]')
      .forEach(function (modal) {
        modals[modal.id] = modal;
      });

    function openModal(id) {
      var target = modals[id];
      if (!target || !backdrop) return;
      if (activeModalId && modals[activeModalId]) {
        modals[activeModalId].classList.add("hidden", "opacity-0", "scale-95");
        modals[activeModalId].classList.remove("opacity-100", "scale-100");
      }
      activeModalId = id;
      backdrop.classList.remove("pointer-events-none", "opacity-0");
      backdrop.classList.add("pointer-events-auto", "opacity-100");
      target.classList.remove("hidden");
      target.classList.remove("opacity-0", "scale-95");
      target.classList.add("opacity-100", "scale-100");
      document.body.classList.add("overflow-hidden");
    }

    function closeModal() {
      if (!activeModalId || !backdrop) return;
      modals[activeModalId].classList.remove("opacity-100", "scale-100");
      modals[activeModalId].classList.add("opacity-0", "scale-95", "hidden");
      backdrop.classList.add("pointer-events-none", "opacity-0");
      backdrop.classList.remove("pointer-events-auto", "opacity-100");
      document.body.classList.remove("overflow-hidden");
      activeModalId = null;
    }

    document
      .querySelectorAll("[data-open-modal], [data-switch-modal]")
      .forEach(function (trigger) {
        trigger.addEventListener("click", function (event) {
          event.preventDefault();
          openModal(trigger.dataset.openModal || trigger.dataset.switchModal);
        });
      });
    document.querySelectorAll("[data-close-modal]").forEach(function (button) {
      button.addEventListener("click", closeModal);
    });
    if (backdrop)
      backdrop.addEventListener("click", function (event) {
        if (event.target === backdrop) closeModal();
      });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeModal();
    });

    var roleInput = document.getElementById("selected-role-input");
    document.querySelectorAll(".role-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        document.querySelectorAll(".role-pill").forEach(function (item) {
          item.classList.remove("active");
        });
        pill.classList.add("active");
        if (roleInput) roleInput.value = pill.dataset.role;
      });
    });

    var password = document.getElementById("login-password");
    var togglePassword = document.getElementById("toggle-password-btn");
    if (password && togglePassword)
      togglePassword.addEventListener("click", function () {
        password.type = password.type === "password" ? "text" : "password";
      });
  });
})();
