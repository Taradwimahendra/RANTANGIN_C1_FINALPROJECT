CREATE DATABASE IF NOT EXISTS rantangin_db;
USE rantangin_db;

CREATE TABLE Menu (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_menu VARCHAR(100) NOT NULL,
    harga_menu INT NOT NULL
);

CREATE TABLE Orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_pelanggan VARCHAR(100) NOT NULL,
    menu_id INT NOT NULL,
    jumlah_pesanan INT NOT NULL,
    total_harga INT NOT NULL,
    status VARCHAR(50)
        CHECK (status IN ('pesanan sedang diproses', 'selesai', 'dibatalkan')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Relasi
ALTER TABLE Orders
ADD CONSTRAINT fk_menu
FOREIGN KEY (menu_id)
REFERENCES Menu(id)
ON DELETE CASCADE
ON UPDATE CASCADE;

-- Dummy data
INSERT INTO Menu (nama_menu, harga_menu) VALUES
('Paket Nasi Box', 25000),
('Paket Prasmanan', 50000),
('Paket Snack Box', 15000);

INSERT INTO Orders (nama_pelanggan, menu_id, jumlah_pesanan, total_harga, status)
VALUES
('Dodo', 1, 10, 250000, 'pesanan sedang diproses'),
('Joko', 2, 5, 250000, 'selesai');

SELECT 'Database rantangin berhasil dibuat!' AS status;

-- bagian crud
-- create
INSERT INTO Menu (nama_menu, harga_menu)
VALUES ('Paket Hemat', 20000);

INSERT INTO Orders (nama_pelanggan, menu_id, jumlah_pesanan, total_harga, status)
VALUES ('Ayu', 3, 2, 30000, 'pesanan sedang diproses');

-- read
SELECT * FROM Menu;

SELECT 
    Orders.id,
    nama_pelanggan,
    Menu.nama_menu,
    jumlah_pesanan,
    total_harga,
    status,
    created_at
FROM Orders
JOIN Menu ON Orders.menu_id = Menu.id;

-- bag update
UPDATE Orders
SET jumlah_pesanan = 8,
    total_harga = 200000,
    status = 'selesai'
WHERE id = 1;

UPDATE Orders
SET menu_id = 2
WHERE id = 1;

--bag delete
DELETE FROM Orders WHERE id = 2;

DELETE FROM Menu WHERE id = 1;
