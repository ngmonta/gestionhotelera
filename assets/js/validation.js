(function () {
  "use strict";

  function messageFor(field) {
    if (field.validity.valueMissing) return "Este campo es obligatorio.";
    if (field.validity.typeMismatch) return "Introduce un valor válido.";
    if (field.validity.rangeUnderflow) return "El valor es demasiado bajo.";
    if (field.validity.rangeOverflow) return "El valor es demasiado alto.";
    if (field.validity.patternMismatch) return "El formato no es válido.";
    return "Revisa este campo.";
  }

  function clearError(field) {
    field.classList.remove("field-error");
    field.removeAttribute("aria-invalid");
    var error = document.getElementById(field.id + "-error");
    if (error) error.remove();
  }

  function validateField(field) {
    if (field.disabled || field.type === "hidden") return true;
    if (field.checkValidity()) {
      clearError(field);
      return true;
    }

    field.classList.add("field-error");
    field.setAttribute("aria-invalid", "true");
    var error = document.getElementById(field.id + "-error");
    if (!error) {
      error = document.createElement("small");
      error.id = field.id + "-error";
      error.className = "field-error-message";
      field.parentElement.appendChild(error);
    }
    error.textContent = messageFor(field);
    field.setAttribute("aria-describedby", error.id);
    return false;
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-logout]").forEach(function (button) {
      button.addEventListener("click", function () {
        window.location.href = "../Index.html";
      });
    });

    document.querySelectorAll("form").forEach(function (form) {
      form.setAttribute("novalidate", "novalidate");
      form.addEventListener("input", function (event) {
        if (event.target.matches("input, select, textarea"))
          validateField(event.target);
      });
      form.addEventListener("submit", function (event) {
        var valid = true;
        Array.prototype.forEach.call(form.elements, function (field) {
          if (!validateField(field)) valid = false;
        });
        if (!valid) event.preventDefault();
      });
    });
  });
})();
