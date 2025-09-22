document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const res = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem('token', data.token);
      window.location.href = 'products.html';
    } else {
      alert('Error en login');
    }
  } catch (err) {
    alert('Error: ' + err.message);
  }
});

// Función de logout (agrega en products.html)
function logout() {
  localStorage.removeItem('token');
  window.location.href = 'index.html';
}