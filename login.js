
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        if (email === '') {
            alert('Please enter your email');
            emailInput.focus();
            emailInput.style.borderColor = 'red';
            return;
        }
        if (!email.includes('@') || !email.includes('.')) {
            alert('Please enter a valid email address (example@domain.com)');
            emailInput.focus();
            emailInput.style.borderColor = 'red';
            return;
        }
        
        if (password === '') {
            alert('Please enter your password');
            passwordInput.focus();
            passwordInput.style.borderColor = 'red';
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            passwordInput.focus();
            passwordInput.style.borderColor = 'red';
            return;
        }
alert('Login successful!\nWelcome back to Shoply');
window.location.href = "index.html";

        loginForm.reset();
        emailInput.style.borderColor = '';
        passwordInput.style.borderColor = '';
    });
    emailInput.addEventListener('input', function() {
        this.style.borderColor = '';
    });
    
    passwordInput.addEventListener('input', function() {
        this.style.borderColor = '';
    });
    passwordInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            loginForm.dispatchEvent(new Event('submit'));
        }
    });
});