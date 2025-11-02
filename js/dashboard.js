// Greeting based on time
const now = new Date();
const hour = now.getHours();
let greetingText = '';

if (hour < 10) {
    greetingText = 'Selamat Pagi';
} else if (hour < 14) {
    greetingText = 'Selamat Siang';
} else if (hour < 18) {
    greetingText = 'Selamat Sore';
} else {
    greetingText = 'Selamat Malam';
}

document.getElementById('greeting').textContent = greetingText + '!';

// Logout functionality
const logoutModal = document.getElementById('logoutModal');
const logoutBtn = document.getElementById('logoutBtn');
const confirmLogout = document.getElementById('confirmLogout');
const cancelLogout = document.getElementById('cancelLogout');

logoutBtn.addEventListener('click', function() {
    logoutModal.style.display = 'block';
});

confirmLogout.addEventListener('click', function() {
    window.location.href = 'login.html';
});

cancelLogout.addEventListener('click', function() {
    logoutModal.style.display = 'none';
});

document.querySelectorAll('.close').forEach(close => {
    close.addEventListener('click', function() {
        logoutModal.style.display = 'none';
    });
});

