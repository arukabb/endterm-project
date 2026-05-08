$(document).ready(function () {
  const form = $("#contact-form");
  const offerModal = $("#offer-modal");
  const offerBackdrop = $("#offer-backdrop");
  const galleryItems = $(".gallery-item");
  const galleryStatus = $("#gallery-status");
  let lastFocusedElement = null;
  const fields = {
    name: {
      input: $("#name"),
      feedback: $("#name-feedback"),
    },
    email: {
      input: $("#email"),
      feedback: $("#email-feedback"),
    },
    password: {
      input: $("#password"),
      feedback: $("#password-feedback"),
    },
    confirmPassword: {
      input: $("#confirm-password"),
      feedback: $("#confirm-password-feedback"),
    },
    message: {
      input: $("#message"),
      feedback: $("#message-feedback"),
    },
  };

  function setFieldState(field, isValid, message) {
    field.input.removeClass("is-valid is-invalid");
    field.feedback.removeClass("feedback-success feedback-error");

    if (!message) {
      field.feedback.text("");
      return;
    }

    field.input.addClass(isValid ? "is-valid" : "is-invalid");
    field.feedback
      .addClass(isValid ? "feedback-success" : "feedback-error")
      .text(message);
  }

  function validateName() {
    const value = fields.name.input.val().trim();

    if (!value) {
      setFieldState(fields.name, false, "Name is required.");
      return false;
    }

    if (value.length < 2) {
      setFieldState(fields.name, false, "Name must be at least 2 characters.");
      return false;
    }

    setFieldState(fields.name, true, "Name looks good.");
    return true;
  }

  function validateEmail() {
    const value = fields.email.input.val().trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value) {
      setFieldState(fields.email, false, "Email is required.");
      return false;
    }

    if (!emailPattern.test(value)) {
      setFieldState(fields.email, false, "Enter a valid email address.");
      return false;
    }

    setFieldState(fields.email, true, "Email format is valid.");
    return true;
  }

  function validatePassword() {
    const value = fields.password.input.val();

    if (!value) {
      setFieldState(fields.password, false, "Password is required.");
      return false;
    }

    if (value.length < 6) {
      setFieldState(fields.password, false, "Password must be at least 6 characters.");
      return false;
    }

    setFieldState(fields.password, true, "Password length is valid.");
    return true;
  }

  function validateConfirmPassword() {
    const passwordValue = fields.password.input.val();
    const confirmValue = fields.confirmPassword.input.val();

    if (!confirmValue) {
      setFieldState(fields.confirmPassword, false, "Please confirm your password.");
      return false;
    }

    if (passwordValue !== confirmValue) {
      setFieldState(fields.confirmPassword, false, "Passwords do not match.");
      return false;
    }

    setFieldState(fields.confirmPassword, true, "Passwords match.");
    return true;
  }

  function validateMessage() {
    const value = fields.message.input.val().trim();

    if (!value) {
      setFieldState(fields.message, false, "Message is required.");
      return false;
    }

    if (value.length < 10) {
      setFieldState(fields.message, false, "Message must be at least 10 characters.");
      return false;
    }

    setFieldState(fields.message, true, "Message looks complete.");
    return true;
  }

  function validateForm() {
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();
    const isMessageValid = validateMessage();

    return (
      isNameValid &&
      isEmailValid &&
      isPasswordValid &&
      isConfirmValid &&
      isMessageValid
    );
  }

  fields.name.input.on("input blur", validateName);
  fields.email.input.on("input blur", validateEmail);
  fields.password.input.on("input blur", function () {
    validatePassword();
    if (fields.confirmPassword.input.val()) {
      validateConfirmPassword();
    }
  });
  fields.confirmPassword.input.on("input blur", validateConfirmPassword);
  fields.message.input.on("input blur", validateMessage);

  form.on("submit", function (event) {
    event.preventDefault();

    const isFormValid = validateForm();
    const status = $("#form-status");

    status.removeClass("feedback-success feedback-error");

    if (isFormValid) {
      status
        .addClass("feedback-success")
        .text("Form submitted successfully. Your booking request is ready.");
      form[0].reset();
      $.each(fields, function (_, field) {
        field.input.removeClass("is-valid is-invalid");
        field.feedback.removeClass("feedback-success feedback-error").text("");
      });
      return;
    }

    status
      .addClass("feedback-error")
      .text("Please fix the highlighted fields before submitting.");
  });

  form.on("reset", function () {
    $("#form-status").removeClass("feedback-success feedback-error").text("");
    window.setTimeout(function () {
      $.each(fields, function (_, field) {
        field.input.removeClass("is-valid is-invalid");
        field.feedback.removeClass("feedback-success feedback-error").text("");
      });
    }, 0);
  });

  function openModal() {
    lastFocusedElement = document.activeElement;
    offerBackdrop.show();
    offerModal.attr("aria-hidden", "false").fadeIn(200, function () {
      offerModal.trigger("focus");
    });
    $("body").css("overflow", "hidden");
  }

  function closeModal() {
    offerModal.attr("aria-hidden", "true").fadeOut(200);
    offerBackdrop.hide();
    $("body").css("overflow", "");
    if (lastFocusedElement) {
      $(lastFocusedElement).trigger("focus");
    }
  }

  $("#open-modal-btn").on("click", openModal);
  $("#close-modal-btn, #offer-backdrop").on("click", closeModal);

  $("#modal-contact-btn").on("click", function () {
    closeModal();
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    window.setTimeout(function () {
      $("#name").trigger("focus");
    }, 400);
  });

  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && offerModal.is(":visible")) {
      closeModal();
    }
  });

  $(".btn-filter").on("click", function () {
    const filter = $(this).data("filter");
    const visibleItems =
      filter === "all"
        ? galleryItems
        : galleryItems.filter(function () {
            return $(this).data("category") === filter;
          });

    $(".btn-filter").removeClass("active");
    $(this).addClass("active");

    galleryItems.stop(true, true).fadeOut(180);

    window.setTimeout(function () {
      visibleItems.fadeIn(240);
    }, 190);

    if (filter === "all") {
      galleryStatus.text("Showing all studio spaces.");
      return;
    }

    galleryStatus.text(
      "Showing " +
        filter.charAt(0).toUpperCase() +
        filter.slice(1) +
        " projects."
    );
  });
});
