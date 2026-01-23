// register.js - Simple validation
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    
    // Check if passwords match
    function checkPasswords() {
        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity("Passwords don't match");
            return false;
        } else {
            confirmPassword.setCustomValidity('');
            return true;
        }
    }
    
    // Real-time check
    password.addEventListener('input', checkPasswords);
    confirmPassword.addEventListener('input', checkPasswords);
    
    // Form submission
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!checkPasswords()) {
            alert('Please make sure passwords match!');
            confirmPassword.focus();
            return;
        }
        
        // Get form data
        const userData = {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            password: password.value,
            agreedToTerms: document.getElementById('terms').checked
        };
        
        // In real app, you would send this to your server
        console.log('User registration:', userData);
        
        // Show success and redirect
        alert('Account created successfully! Redirecting to login...');
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    });
});