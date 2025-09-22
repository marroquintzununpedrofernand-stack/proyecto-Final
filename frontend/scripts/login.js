document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) throw new Error('Invalid credentials');

    const { token } = await response.json();
    localStorage.setItem('token', token);
    window.location.href = 'products.html';
  } catch (err) {
    alert('Error: ' + err.message);
  }
});