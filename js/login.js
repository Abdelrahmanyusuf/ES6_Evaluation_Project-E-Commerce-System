const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const identifier = document.getElementById('identifier').value;
    const password = document.getElementById('password').value;

    if (login(identifier, password)) {
        window.location.href = 'index.html';
    } else {
        errorText.textContent = 'Invalid username/email or password.';
        errorMessage.style.display = 'flex';
    }
});
