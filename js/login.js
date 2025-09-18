document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form');
    const fullName = document.getElementById('full-name');
    const email = document.getElementById('email');
    const phoneNumber = document.getElementById('phone-number');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm-password');
    const username = document.getElementById('username'); // Untuk login
    const errorLog = document.getElementById('error');

    function validate(e) {
        e.preventDefault();

        errorLog.innerHTML = '';
        errorLog.style.color = 'red';

        // Validasi untuk form register
        if (fullName || email || phoneNumber || password || confirmPassword) {
            // Validasi Full Name
            if (fullName && fullName.value.trim() === '') {
                errorLog.innerHTML = 'Please enter your Full Name';
                return;
            }

            if (fullName && fullName.value.split(' ').length <= 1) {
                errorLog.innerHTML = 'Name must contain at least two words';
                return;
            }

            // Validasi Email
            if (email && !/\S+@\S+\.\S+/.test(email.value)) {
                errorLog.innerHTML = 'Please enter a valid email address';
                return;
            }

            // Validasi Phone Number
            if (phoneNumber && !/^\d{10,15}$/.test(phoneNumber.value)) {
                errorLog.innerHTML = 'Please enter a valid phone number (10-15 digits)';
                return;
            }

            // Validasi Password
            if (password && password.value.length < 8) {
                errorLog.innerHTML = 'Password must be at least 8 characters long';
                return;
            }

            if (password && !/[A-Z]/.test(password.value)) {
                errorLog.innerHTML = 'Password must contain at least one uppercase letter';
                return;
            }

            if (password && !/[0-9]/.test(password.value)) {
                errorLog.innerHTML = 'Password must contain at least one number';
                return;
            }

            if (password && confirmPassword && password.value !== confirmPassword.value) {
                errorLog.innerHTML = 'Passwords do not match';
                return;
            }


            window.location.href = 'home.html';
        }

        // Validasi untuk form login
        if (username || password) {
            // Validasi Username
            if (username && username.value.trim() === '') {
                errorLog.innerHTML = 'Please enter your username';
                return;
            }

            // Validasi Password untuk login
            if (password && password.value.trim() === '') {
                errorLog.innerHTML = 'Please enter your password';
                return;
            }


            window.location.href = 'home.html';
        }
    }

    if (form) {
        form.addEventListener('submit', validate);
    }
});
