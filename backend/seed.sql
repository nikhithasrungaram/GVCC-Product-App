INSERT INTO products (name, short_desc, long_desc, price, image_url) VALUES
('GVCC Laptop', 'High performance laptop', 'GVCC Laptop with 16GB RAM, 512GB SSD and Intel i7 processor.', 75000, 'https://via.placeholder.com/400x300'),
('GVCC Phone', 'Sleek smartphone', 'GVCC Phone with 6.5" OLED, triple camera and 128GB storage.', 35000, 'https://via.placeholder.com/400x300'),
('GVCC Tablet', 'Lightweight tablet', '10-inch tablet for reading and streaming, 64GB storage.', 22000, 'https://via.placeholder.com/400x300'),
('GVCC Monitor', '24" FHD display', '24-inch Full HD monitor with IPS panel.', 12000, 'https://via.placeholder.com/400x300'),
('GVCC Headphones', 'Noise-cancelling', 'Bluetooth noise-cancelling headphones with 20hr battery.', 6000, 'https://via.placeholder.com/400x300'),
('GVCC Keyboard', 'Mechanical keyboard', 'Compact mechanical keyboard, RGB backlight.', 3500, 'https://via.placeholder.com/400x300');

INSERT INTO enquiries (product_id, name, email, phone, message) VALUES
(1, 'John Doe', 'john@example.com', '9876543210', 'Is the GVCC Laptop available in black?'),
(2, 'Priya Sharma', 'priya@example.com', '9988776655', 'Does the phone support international warranty?');
