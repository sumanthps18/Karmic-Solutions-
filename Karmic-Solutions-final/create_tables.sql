-- SQL to create tables in Supabase

-- Admins table
CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL
);

-- Insert default admin
INSERT INTO admins (username, password) VALUES ('admin', 'admin123');

-- Employees table
CREATE TABLE employees (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  active BOOLEAN DEFAULT FALSE
);

-- Menu table
CREATE TABLE menu (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL
);

-- Insert sample menu items
INSERT INTO menu (id, name, category) VALUES
('m-1', 'Masala Dosa', 'breakfast'),
('m-2', 'Upma', 'breakfast'),
('m-3', 'Veg Biryani', 'lunch'),
('m-4', 'Paneer Butter Masala with Roti', 'lunch'),
('m-5', 'Samosa', 'evening'),
('m-6', 'Fruit Salad', 'evening');

-- Requests table
CREATE TABLE requests (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  time TIMESTAMP DEFAULT NOW(),
  handled BOOLEAN DEFAULT FALSE
);

-- Selections table
CREATE TABLE selections (
  id TEXT PRIMARY KEY,
  employee TEXT NOT NULL,
  username TEXT NOT NULL,
  item TEXT NOT NULL,
  category TEXT NOT NULL,
  choice TEXT NOT NULL,
  timestamp TIMESTAMP DEFAULT NOW()
);
