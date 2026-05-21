const registerForm = document.getElementById('register-form');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        errorText.textContent = 'Passwords do not match.';
        errorMessage.style.display = 'flex';
        return;
    }

    if (register(username, email, password)) {
        // Show success message
        errorMessage.className = 'alert alert-success';
        errorText.textContent = 'Registration successful! Redirecting to login...';
        errorMessage.style.display = 'flex';

        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    } else {
        errorText.textContent = 'Username already exists. Please try another.';
        errorMessage.style.display = 'flex';
    }
});
