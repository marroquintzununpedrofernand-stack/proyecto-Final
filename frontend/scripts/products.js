const token = localStorage.getItem('token');
if (!token) window.location.href = 'index.html';

const loadProducts = async () => {
  try {
    console.log('Fetching products with token:', token.substring(0, 20) + '...');
    const response = await fetch('http://127.0.0.1:3000/api/products', {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log('Response status:', response.status);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const products = await response.json();
    console.log('Products received:', products);
    const tbody = document.querySelector('#productsTable tbody');
    tbody.innerHTML = '';
    if (products.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" class="text-center">No hay productos disponibles.</td></tr>';
    } else {
      products.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${p.id}</td><td>${p.name}</td><td>${p.category}</td><td>${p.brand}</td><td>${p.price}</td><td>${p.stock}</td><td>${p.description}</td>
          <td><button class="btn btn-sm btn-warning" onclick="editProduct(${p.id})">Editar</button><button class="btn btn-sm btn-danger" onclick="deleteProduct(${p.id})">Eliminar</button></td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (err) {
    console.error('Load error:', err);
    alert('Error loading products: ' + err.message);
  }
};

loadProducts();

const productForm = document.getElementById('productForm');
productForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const product = {
    id: document.getElementById('productId').value || null,
    name: document.getElementById('name').value,
    category: document.getElementById('category').value,
    brand: document.getElementById('brand').value,
    price: parseFloat(document.getElementById('price').value),
    stock: parseInt(document.getElementById('stock').value),
    description: document.getElementById('description').value,
  };
  try {
    const url = product.id ? `http://127.0.0.1:3000/api/products/${product.id}` : 'http://127.0.0.1:3000/api/products';
    const method = product.id ? 'PUT' : 'POST';
    console.log('Sending product:', product);
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(product),
    });
    console.log('Response status:', response.status);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const result = await response.json();
    console.log('Product saved:', result);
    loadProducts();
    productForm.reset();
    document.getElementById('productId').value = '';
  } catch (err) {
    console.error('Form error:', err);
    alert('Error saving product: ' + err.message);
  }
});

function editProduct(id) {
  console.log('Edit button clicked for id:', id); // Depuración
  fetch(`http://127.0.0.1:3000/api/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then(res => {
      console.log('Fetch response status:', res.status);
      return res.json();
    })
    .then(product => {
      console.log('Product fetched:', product);
      document.getElementById('productId').value = product.id;
      document.getElementById('name').value = product.name;
      document.getElementById('category').value = product.category;
      document.getElementById('brand').value = product.brand;
      document.getElementById('price').value = product.price;
      document.getElementById('stock').value = product.stock;
      document.getElementById('description').value = product.description;
    })
    .catch(err => console.error('Edit error:', err));
}

function deleteProduct(id) {
  if (confirm('¿Seguro que quieres eliminar este producto?')) {
    fetch(`http://127.0.0.1:3000/api/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        loadProducts();
      })
      .catch(err => console.error('Delete error:', err));
  }
}

document.getElementById('logout').addEventListener('click', () => {
  localStorage.removeItem('token');
  window.location.href = 'index.html';
});