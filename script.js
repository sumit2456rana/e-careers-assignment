$(document).ready(() => {
  function validateForm(element) {
    console.log(element);
    let val = $(element).val().trim();
    let msg = "";

    if (element.id == "firstName") {
      if (!val) msg = "Please enter your first name!";
      else if (val.length < 3)
        msg = "First name should be at least 3 characters";
    } else if (element.id == "lastName") {
      if (!val) msg = "Please enter your last name!";
      else if (val.length < 3)
        msg = "Last name should be at least 3 characters";
    } else if (element.id == "email") {
      if (!val) msg = "Please enter your email!";
      else if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(val))
        msg = "Please enter valid email!";
    } else if (element.id == "phone") {
      if (!val) msg = "Please enter your phone number!";
      else if (!/^[0-9]{10}$/.test(val))
        msg = "Please enter a valid 10-digit phone number!";
    } else if (element.id == "course") {
      if (!val) msg = "Please select a course!";
    }

    $(element).next(".error").text(msg);

    if (msg) {
      $(element).addClass("is-invalid");
    } else {
      $(element).removeClass("is-invalid");
    }

    return msg == "";
  }

  $("#myForm input, #myForm select").on("blur change keyup", function () {
    validateForm(this);
  });

  $("#myForm").submit((e) => {
    e.preventDefault();
    console.log("Work");

    let allValid = true;

    $("#myForm input, #myForm select").each(function () {
      if (!validateForm(this)) allValid = false;
    });

    if (allValid) {
      $("button[type='submit']").before(
        '<p class="text-success">✅ Form submitted successfully.</p>'
      );
    }
  });
});
