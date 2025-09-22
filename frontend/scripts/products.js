const token = localStorage.getItem('token');
if (!token) window.location.href = 'index.html';

const loadProducts = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/products', {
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

const filterProducts = () => {
  const search = document.getElementById('search').value.toLowerCase();
  const rows = document.querySelectorAll('#productsTable tbody tr');
  rows.forEach(row => {
    const name = row.children[1].textContent.toLowerCase();
    row.style.display = name.includes(search) ? '' : 'none';
  });
};

document.getElementById('search').addEventListener('input', filterProducts);

document.getElementById('productForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('productId').value;
  const data = {
    name: document.getElementById('name').value,
    category: document.getElementById('category').value,
    brand: document.getElementById('brand').value,
    price: parseFloat(document.getElementById('price').value),
    stock: parseInt(document.getElementById('stock').value),
    description: document.getElementById('description').value,
  };

  const url = id ? `http://localhost:5000/api/products/${id}` : 'http://localhost:5000/api/products';
  const method = id ? 'PUT' : 'POST';

  try {
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
    loadProducts();
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
  } catch (err) {
    alert('Error saving product');
  }
});

window.editProduct = async (id) => {
  try {
    const response = await fetch(`http://localhost:5000/api/products/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const p = await response.json();
    document.getElementById('productId').value = p.id;
    document.getElementById('name').value = p.name;
    document.getElementById('category').value = p.category;
    document.getElementById('brand').value = p.brand;
    document.getElementById('price').value = p.price;
    document.getElementById('stock').value = p.stock;
    document.getElementById('description').value = p.description;
  } catch (err) {
    alert('Error editing');
  }
};

window.deleteProduct = async (id) => {
  if (confirm('¿Eliminar producto?')) {
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      loadProducts();
    } catch (err) {
      alert('Error deleting');
    }
  }
};

document.getElementById('logout').addEventListener('click', () => {
  localStorage.removeItem('token');
  window.location.href = 'index.html';
});

loadProducts();