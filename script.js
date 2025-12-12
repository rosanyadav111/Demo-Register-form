// Get form and elements
const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const successDetails = document.getElementById("successDetails");

// Form input elements
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const phone = document.getElementById("phone");
const dob = document.getElementById("dob");
const terms = document.getElementById("terms");

// Error message elements
const errors = {
  nameError: document.getElementById("nameError"),
  emailError: document.getElementById("emailError"),
  passwordError: document.getElementById("passwordError"),
  confirmPasswordError: document.getElementById("confirmPasswordError"),
  phoneError: document.getElementById("phoneError"),
  dobError: document.getElementById("dobError"),
  genderError: document.getElementById("genderError"),
  termsError: document.getElementById("termsError"),
};

// ===========================
// VALIDATION FUNCTIONS
// ===========================

// Validate Full Name
function validateFullName() {
  const nameValue = fullName.value.trim();
  const nameRegex = /^[a-zA-Z\s]{3,}$/;

  if (nameValue === "") {
    showError("nameError", "Full name is required");
    return false;
  } else if (!nameRegex.test(nameValue)) {
    showError(
      "nameError",
      "Name must be at least 3 characters and contain only letters"
    );
    return false;
  } else {
    clearError("nameError");
    return true;
  }
}

// Validate Email
function validateEmail() {
  const emailValue = email.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === "") {
    showError("emailError", "Email is required");
    return false;
  } else if (!emailRegex.test(emailValue)) {
    showError("emailError", "Please enter a valid email address");
    return false;
  } else {
    clearError("emailError");
    return true;
  }
}

// Validate Password
function validatePassword() {
  const passwordValue = password.value.trim();

  if (passwordValue === "") {
    showError("passwordError", "Password is required");
    return false;
  } else if (passwordValue.length < 6) {
    showError("passwordError", "Password must be at least 6 characters long");
    return false;
  } else {
    clearError("passwordError");
    return true;
  }
}

// Validate Confirm Password
function validateConfirmPassword() {
  const confirmPasswordValue = confirmPassword.value.trim();
  const passwordValue = password.value.trim();

  if (confirmPasswordValue === "") {
    showError("confirmPasswordError", "Please confirm your password");
    return false;
  } else if (confirmPasswordValue !== passwordValue) {
    showError("confirmPasswordError", "Passwords do not match");
    return false;
  } else {
    clearError("confirmPasswordError");
    return true;
  }
}

// Validate Phone Number
function validatePhone() {
  const phoneValue = phone.value.trim();
  const phoneRegex = /^[0-9\-\+\(\)\s]{10,}$/;

  if (phoneValue === "") {
    showError("phoneError", "Phone number is required");
    return false;
  } else if (!phoneRegex.test(phoneValue)) {
    showError(
      "phoneError",
      "Please enter a valid phone number (at least 10 digits)"
    );
    return false;
  } else {
    clearError("phoneError");
    return true;
  }
}

// Validate Date of Birth
function validateDOB() {
  const dobValue = dob.value;

  if (dobValue === "") {
    showError("dobError", "Date of birth is required");
    return false;
  }

  const birthDate = new Date(dobValue);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  if (age < 13) {
    showError("dobError", "You must be at least 13 years old to register");
    return false;
  } else {
    clearError("dobError");
    return true;
  }
}

// Validate Gender
function validateGender() {
  const genderSelected = document.querySelector('input[name="gender"]:checked');

  if (!genderSelected) {
    showError("genderError", "Please select a gender");
    return false;
  } else {
    clearError("genderError");
    return true;
  }
}

// Validate Terms and Conditions
function validateTerms() {
  if (!terms.checked) {
    showError("termsError", "You must agree to the terms and conditions");
    return false;
  } else {
    clearError("termsError");
    return true;
  }
}

// ===========================
// HELPER FUNCTIONS
// ===========================

// Show error message
function showError(errorId, message) {
  errors[errorId].textContent = message;
  errors[errorId].classList.add("show");

  // Add error style to input (if exists)
  const inputId = errorId.replace("Error", "");
  const input = document.getElementById(inputId);
  if (input) {
    input.parentElement.classList.add("error");
  }
}

// Clear error message
function clearError(errorId) {
  errors[errorId].textContent = "";
  errors[errorId].classList.remove("show");

  // Remove error style from input
  const inputId = errorId.replace("Error", "");
  const input = document.getElementById(inputId);
  if (input) {
    input.parentElement.classList.remove("error");
  }
}

// ===========================
// REAL-TIME VALIDATION
// ===========================

// Validate on input change
fullName.addEventListener("blur", validateFullName);
email.addEventListener("blur", validateEmail);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);
phone.addEventListener("blur", validatePhone);
dob.addEventListener("blur", validateDOB);

// ===========================
// FORM SUBMISSION
// ===========================

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Validate all fields
  const isNameValid = validateFullName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmPasswordValid = validateConfirmPassword();
  const isPhoneValid = validatePhone();
  const isDOBValid = validateDOB();
  const isGenderValid = validateGender();
  const isTermsValid = validateTerms();

  // If all validations pass, submit the form
  if (
    isNameValid &&
    isEmailValid &&
    isPasswordValid &&
    isConfirmPasswordValid &&
    isPhoneValid &&
    isDOBValid &&
    isGenderValid &&
    isTermsValid
  ) {
    // Collect form data
    const formData = {
      fullName: fullName.value,
      email: email.value,
      phone: phone.value,
      dob: dob.value,
      gender: document.querySelector('input[name="gender"]:checked').value,
    };

    // Hide form and show success message
    form.style.display = "none";
    successMessage.style.display = "block";

    // Display success details
    successDetails.innerHTML = `
            <strong>Welcome, ${formData.fullName}!</strong><br>
            A confirmation email has been sent to: <strong>${formData.email}</strong><br>
            Thank you for registering with us!
        `;

    console.log("Form submitted successfully:", formData);

    // Optional: Reset form and show it again after 5 seconds
    setTimeout(function () {
      form.reset();
      form.style.display = "block";
      successMessage.style.display = "none";
      console.log("Form reset for new registration");
    }, 5000);
  } else {
    console.log("Form validation failed. Please fix the errors above.");
  }
});

// ===========================
// CONSOLE MESSAGES FOR LEARNING
// ===========================

console.log(
  "%c=== Registration Form Loaded ===",
  "color: #667eea; font-size: 16px; font-weight: bold;"
);
console.log("Features included:");
console.log("✓ Form validation on blur and submit");
console.log("✓ Real-time error messages");
console.log("✓ Password matching validation");
console.log("✓ Age verification");
console.log("✓ Email format validation");
console.log("✓ Phone number validation");
console.log("✓ Success message display");
