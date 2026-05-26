document.querySelector('.btn').addEventListener('click', async () => {
    const nfc = document.getElementById('nfc').value;
    const password = document.getElementById('password').value;

    const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nfc, password }),
    });

    const result = await response.json();

    if (response.ok) {
        alert('Login exitoso');

        //  Guarda el NFC en el localStorage para usar en el dashboard
        localStorage.setItem('nfc', nfc);

        // Redirecciona al dashboard
        window.location.href = 'dashboard.html';
    } else {
        alert('Error: ' + result.message);
    }
});
