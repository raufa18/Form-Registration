document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let valid = true;

    // Full Name
    const fullname = document.getElementById('fullname');
    const fullnameError = document.getElementById('fullnameError');
    if (fullname.value.trim().length < 3) {
        fullnameError.textContent = "Full Name must be at least 3 characters.";
        fullname.classList.add('invalid');
        valid = false;
    } else {
        fullnameError.textContent = "";
        fullname.classList.remove('invalid');
    }

    // Email
    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Enter a valid email address.";
        email.classList.add('invalid');
        valid = false;
    } else {
        emailError.textContent = "";
        email.classList.remove('invalid');
    }

    // Password
    const password = document.getElementById('password');
    const passwordError = document.getElementById('passwordError');
    const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;
    if (!passwordPattern.test(password.value)) {
        passwordError.textContent = "Password must be 6+ chars, 1 uppercase, 1 number, 1 special char.";
        password.classList.add('invalid');
        valid = false;
    } else {
        passwordError.textContent = "";
        password.classList.remove('invalid');
    }

    // Confirm Password
    const confirmPassword = document.getElementById('confirmPassword');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    if (confirmPassword.value !== password.value || confirmPassword.value === "") {
        confirmPasswordError.textContent = "Passwords do not match.";
        confirmPassword.classList.add('invalid');
        valid = false;
    } else {
        confirmPasswordError.textContent = "";
        confirmPassword.classList.remove('invalid');
    }

    // Phone Number
    const phone = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(phone.value.trim())) {
        phoneError.textContent = "Phone number must be exactly 10 digits.";
        phone.classList.add('invalid');
        valid = false;
    } else {
        phoneError.textContent = "";
        phone.classList.remove('invalid');
    }

    // Gender
    const gender = document.getElementById('gender');
    const genderError = document.getElementById('genderError');
    if (gender.value === "") {
        genderError.textContent = "Please select your gender.";
        gender.classList.add('invalid');
        valid = false;
    } else {
        genderError.textContent = "";
        gender.classList.remove('invalid');
    }

    if (valid) {
        alert('Registration Successful!');
        document.getElementById('registrationForm').reset();
    }
});