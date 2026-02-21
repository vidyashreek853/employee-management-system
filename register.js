document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // prevent page reload

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!name || !email || !password) {
        alert('Please fill all fields');
        return;
    }

    try {
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert(data.message); // "User registered successfully"
            window.location.href = '/pages/login.html'; // redirect to login
        } else {
            alert(data.message); // show backend error
        }
    } catch (err) {
        console.error(err);
        alert('Registration failed');
    }
});