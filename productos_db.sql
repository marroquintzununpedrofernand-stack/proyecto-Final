CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50),
  brand VARCHAR(50),
  price DECIMAL(10,2),
  stock INTEGER,
  description TEXT
);

-- Usuario de prueba (hash de 'password' con bcrypt)
UPDATE users SET password = '$2a$10$oSLkmtcRSsLreJataWeeRujpCJebS9LFMFfsnJZphjh0cWU3kn8ku' WHERE username = 'admin';
SELECT * FROM users;


INSERT INTO products (name, category, brand, price, stock, description) VALUES
('Laptop Pro', 'Computadora', 'Dell', 1200.00, 8, 'Portátil de alta gama con i7'),
('Mouse inalámbrico', 'Accesorio', 'Logitech', 35.75, 25, 'Mouse ergonómico con batería recargable'),
('Teclado mecánico', 'Accesorio', 'Corsair', 89.99, 15, 'Teclado RGB con switches Cherry MX'),
('Monitor 24"', 'Pantalla', 'LG', 150.50, 10, 'Monitor Full HD con panel IPS'),
('Auriculares', 'Audio', 'Sony', 99.00, 20, 'Auriculares con cancelación de ruido'),
('Router Wi-Fi 6', 'Red', 'TP-Link', 79.95, 12, 'Router de alta velocidad con cobertura amplia');

SELECT * FROM products;   