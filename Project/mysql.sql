-- Users table
CREATE TABLE IF NOT EXISTS user (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample users
INSERT INTO user (username, email, password) VALUES
('Alice', 'alice@gmail.com', 'password123'),
('Bob', 'bob@gmail.com', 'password123'),
('Charlie', 'charlie@gmail.com', 'password123'),
('Diana', 'diana@gmail.com', 'password123'),
('Evan', 'evan@gmail.com', 'password123');

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert example products
INSERT INTO products (name, description, category) VALUES
('ROG Zephyrus G14 GA401', 'Powerful and compact gaming laptop.', 'laptop'),
('Asus RoG Strix G15', 'High-performance laptop for gaming and work.', 'laptop'),
('rtx 5080','high end Graphic card','graphic card'),
('rtx 5090','high end flagship Graphic card','graphic card');
