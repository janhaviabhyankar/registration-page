// Grab the elements from the HTML
const registrationForm = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

// Listen for when the user clicks the Register button
registrationForm.addEventListener('submit', function(event) {
    // 1. Prevent the page from reloading
    event.preventDefault();

    // 2. Simple validation check: Do the passwords match?
    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match! Please try again.");
        return; // Stops the function here
    }

    // 3. Hide the form
    registrationForm.classList.add('hidden');

    // 4. Show the success "Thanks" message
    successMessage.classList.remove('hidden');
});