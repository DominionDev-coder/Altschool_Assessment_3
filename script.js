// Select the form
const form = document.getElementById('registrationForm');

// Helper regex patterns
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

form.addEventListener('submit', function(e) {
    e.preventDefault(); // prevent form submission

    // Get input values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const age = parseInt(document.getElementById('age').value);

    // Validation flags
    let errors = [];

    // Full Name Validation
    if (!fullName || fullName.split(' ').length < 2) {
        errors.push("Full Name must contain at least 2 words.");
    }

    // Email Validation
    if (!emailPattern.test(email)) {
        errors.push("Email must be in a valid format (example@domain.com).");
    }

    // Password Validation
    if (!passwordPattern.test(password)) {
        errors.push("Password must be at least 8 characters, include 1 uppercase, 1 number, and 1 special character.");
    }

    // Confirm Password Validation
    if (password !== confirmPassword) {
        errors.push("Confirm Password must match the Password.");
    }

    // Age Validation
    if (isNaN(age) || age < 18) {
        errors.push("Age must be 18 or older.");
    }

    // Display Errors or Success
    if (errors.length > 0) {
        alert("Please fix the following errors:\n\n" + errors.join("\n"));
    } else {
        alert("Registration Successful! 🎉");
        form.reset(); // Optional: clear the form
    }
});

// Optional Bonus: Real-time validation
form.addEventListener('input', function(e) {
    const target = e.target;

    if (target.id === 'fullName') {
        target.style.borderColor = target.value.split(' ').length >= 2 ? 'green' : 'red';
    }

    if (target.id === 'email') {
        target.style.borderColor = emailPattern.test(target.value) ? 'green' : 'red';
    }

    if (target.id === 'password') {
        target.style.borderColor = passwordPattern.test(target.value) ? 'green' : 'red';
    }

    if (target.id === 'confirmPassword') {
        const password = document.getElementById('password').value;
        target.style.borderColor = target.value === password ? 'green' : 'red';
    }

    if (target.id === 'age') {
        const ageVal = parseInt(target.value);
        target.style.borderColor = (!isNaN(ageVal) && ageVal >= 18) ? 'green' : 'red';
    }
});
