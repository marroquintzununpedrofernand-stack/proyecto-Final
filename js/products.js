const token = localStorage.getItem('token');
if (!token) window.location.href = 'index.html';

async function loadProducts() {
  try {
    const res = await fetch('http://localhost:3000/api/products', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const products = await res.json();
    const tableBody = document.getElementById('productTable');
    tableBody.innerHTML = '';
    products.forEach(product => {
      const row = `<tr>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.brand}</td>
        <td>${product.price}</td>
        <td>${product.stock}</td>
        <td>${product.description}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editProduct(${product.id})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct(${product.id})">Eliminar</button>
        </td>
      </tr>`;
      tableBody.innerHTML += row;
    });
  } catch (err) {
    alert('Error: ' + err.message);
  }
}

document.getElementById('productForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('productId').value;
  const data = {
    name: document.getElementById('name').value,
    category: document.getElementById('category').value,
    brand: document.getElementById('brand').value,
    price: document.getElementById('price').value,
    stock: document.getElementById('stock').value,
    description: document.getElementById('description').value
  };

  const url = id ? `http://localhost:3000/api/products/${id}` : 'http://localhost:3000/api/products';
  const method = id ? 'PUT' : 'POST';

  try {
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(data)
    });
    loadProducts();
    resetForm();
  } catch (err) {
    alert('Error: ' + err.message);
  }
});

async function editProduct(id) {
  try {
    const res = await fetch(`http://localhost:3000/api/products/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const product = await res.json();
    document.getElementById('productId').value = product.id;
    document.getElementById('name').value = product.name;
    document.getElementById('category').value = product.category;
    document.getElementById('brand').value = product.brand;
    document.getElementById('price').value = product.price;
    document.getElementById('stock').value = product.stock;
    document.getElementById('description').value = product.description;
  } catch (err) {
    alert('Error: ' + err.message);
  }
}

async function deleteProduct(id) {
  if (confirm('¿Confirmar eliminación?')) {
    try {
      await fetch(`http://localhost:3000/api/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      loadProducts();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  }
}

function resetForm() {
  document.getElementById('productForm').reset();
  document.getElementById('productId').value = '';
}

// Búsqueda y filtro
document.getElementById('search').addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const rows = document.querySelectorAll('#productTable tr');
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(searchTerm) ? '' : 'none';
  });
});

loadProducts();