document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('http://127.0.0.1:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const errorData = await response.json(); // Intenta obtener el mensaje del servidor
      throw new Error(`HTTP error! Status: ${response.status} - ${errorData.message || 'No details'}`);
    }
    const { token } = await response.json();
    localStorage.setItem('token', token);
    window.location.href = '/products.html';
  } catch (err) {
    console.error('Fetch error details:', err); // Más detalle en Console
    alert('Error: ' + err.message);
  }
});