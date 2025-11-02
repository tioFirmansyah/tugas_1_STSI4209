document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const user = dataPengguna.find(u => u.email === email && u.password === password);
    if (user) {
        // Show success modal
        const successModal = document.getElementById('successModal');
        successModal.style.display = 'block';
        // Redirect after 2 seconds
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);
    } else {
        // Show failed modal
        const failedModal = document.getElementById('failedModal');
        failedModal.style.display = 'block';
    }
});

// Modal functionality
const forgotModal = document.getElementById('forgotModal');
const registerModal = document.getElementById('registerModal');
const successModal = document.getElementById('successModal');
const failedModal = document.getElementById('failedModal');

document.getElementById('forgotPassword').addEventListener('click', function() {
    forgotModal.style.display = 'block';
});

document.getElementById('register').addEventListener('click', function() {
    registerModal.style.display = 'block';
});

document.querySelectorAll('.close').forEach(close => {
    close.addEventListener('click', function() {
        forgotModal.style.display = 'none';
        registerModal.style.display = 'none';
        successModal.style.display = 'none';
        failedModal.style.display = 'none';
    });
});

window.addEventListener('click', function(event) {
    if (event.target == forgotModal) {
        forgotModal.style.display = 'none';
    }
    if (event.target == registerModal) {
        registerModal.style.display = 'none';
    }
    // For popups, no overlay click to close
});