const token = localStorage.getItem('token');
if (!token) window.location.href = 'index.html';

const loadProducts = async () => {
  try {
    const response = await fetch('http://127.0.0.1:3000/api/products', { // Ajustado a 3000
      headers: { Authorization: `Bearer ${token}` },
    });
    const products = await response.json();
    const tbody = document.querySelector('#productsTable tbody');
    tbody.innerHTML = '';
    products.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.id}</td><td>${p.name}</td><td>${p.category}</td><td>${p.brand}</td><td>${p.price}</td><td>${p.stock}</td><td>${p.description}</td>
        <td>
          <button class="btn btn-sm btn-warning" onclick="editProduct(${p.id})">Editar</button>
          <button class="btn btn-sm btn-danger" onclick="deleteProduct(${p.id})">Eliminar</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    alert('Error loading products');
  }
};

// ... resto del código (filterProducts, productForm, etc.) con URLs ajustadas a 'http://127.0.0.1:5000'