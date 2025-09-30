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
INSERT INTO users (username, password) VALUES ('admin', '$2b$10$K.0XhK6K6K6K6K6K6K6K6u');  -- Genera el hash con bcrypt

