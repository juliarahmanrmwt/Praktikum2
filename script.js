function toggleAuth(type) {
    const loginForm = document.getElementById('login-form');
    const tabLogin = document.getElementById('tab-login');
    loginForm.classList.remove('d-none');
    tabLogin.classList.add('active');
    tabLogin.classList.remove('text-secondary');
}

document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Berhasil! Selamat datang di Petani GenZ.");
        window.location.href = 'home.html';
    });
});