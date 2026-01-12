const express = require('express');
const router = express.Router();
const db = require('../config/database');

// --- HOME / DASHBOARD ---
router.get('/', (req, res) => {
    res.render('index', { 
        groupName: process.env.GROUP_NAME || 'Admin' 
    });
});

// --- BAGIAN MENU ---

// Read: Tampilkan semua menu
router.get('/menus', (req, res) => {
    const query = 'SELECT * FROM Menu ORDER BY id DESC';
    db.query(query, (err, results) => {
        if (err) {
            console.error("Gagal mengambil data menu:", err);
            return res.status(500).send("Terjadi kesalahan pada server.");
        }
        res.render('menus/index', { menus: results });
    });
});

// Create: Form tambah menu
router.get('/menus/create', (req, res) => {
    res.render('menus/create');
});

// Store: Simpan menu baru
router.post('/menus/store', (req, res) => {
    const { nama_menu, harga_menu } = req.body;
    const query = 'INSERT INTO Menu (nama_menu, harga_menu) VALUES (?, ?)';
    db.query(query, [nama_menu, harga_menu], (err) => {
        if (err) {
            console.error("Gagal menyimpan menu:", err);
            return res.status(500).send("Gagal menyimpan data ke database.");
        }
        res.redirect('/menus');
    });
});

// Edit: Tampilkan form edit menu
router.get('/menus/edit/:id', (req, res) => {
    const query = 'SELECT * FROM Menu WHERE id = ?';
    db.query(query, [req.params.id], (err, result) => {
        if (err || result.length === 0) {
            console.error("Menu tidak ditemukan:", err);
            return res.status(404).send("Menu tidak ditemukan.");
        }
        res.render('menus/edit', { menu: result[0] });
    });
});

// Update: Simpan perubahan menu
router.post('/menus/update/:id', (req, res) => {
    const { nama_menu, harga_menu } = req.body;
    const { id } = req.params;
    const query = 'UPDATE Menu SET nama_menu = ?, harga_menu = ? WHERE id = ?';
    db.query(query, [nama_menu, harga_menu, id], (err) => {
        if (err) {
            console.error("DATABASE ERROR (Update Menu):", err.message);
            return res.status(500).send("Gagal memperbarui data: " + err.message);
        }
        res.redirect('/menus');
    });
});

// Delete: Hapus menu
router.get('/menus/delete/:id', (req, res) => {
    const query = 'DELETE FROM Menu WHERE id = ?';
    db.query(query, [req.params.id], (err) => {
        if (err) {
            console.error("Gagal menghapus menu:", err);
            return res.status(500).send("Gagal menghapus data. Pastikan menu tidak sedang digunakan di pesanan.");
        }
        res.redirect('/menus');
    });
});


// --- BAGIAN ORDERS ---

// Read: Tampilkan semua pesanan
router.get('/orders', (req, res) => {
    const query = `
        SELECT 
            Orders.id,
            Orders.nama_pelanggan,
            Menu.nama_menu,
            Orders.jumlah_pesanan,
            Orders.total_harga,
            Orders.status,
            Orders.created_at
        FROM Orders
        JOIN Menu ON Orders.menu_id = Menu.id
        ORDER BY Orders.id DESC
    `;
    db.query(query, (err, results) => {
        if (err) {
            console.error("Gagal mengambil data pesanan:", err);
            return res.status(500).send("Terjadi kesalahan server saat mengambil pesanan.");
        }
        res.render('orders/index', { orders: results });
    });
});

// Create: Form tambah pesanan
router.get('/orders/create', (req, res) => {
    db.query('SELECT * FROM Menu', (err, menus) => {
        if (err) {
            console.error("Gagal mengambil menu untuk pesanan:", err);
            return res.status(500).send("Gagal memuat formulir pesanan.");
        }
        res.render('orders/create', { menus: menus });
    });
});

// Store: Simpan pesanan baru
router.post('/orders/store', (req, res) => {
    const { nama_pelanggan, menu_id, jumlah_pesanan, total_harga, status } = req.body;
    const query = 'INSERT INTO Orders (nama_pelanggan, menu_id, jumlah_pesanan, total_harga, status) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [nama_pelanggan, menu_id, jumlah_pesanan, total_harga, status], (err) => {
        if (err) {
            console.error("Gagal menyimpan pesanan:", err);
            return res.status(500).send("Gagal membuat pesanan baru.");
        }
        res.redirect('/orders');
    });
});

// Edit: Tampilkan form edit pesanan
router.get('/orders/edit/:id', (req, res) => {
    const queryOrder = 'SELECT * FROM Orders WHERE id = ?';
    const queryMenus = 'SELECT * FROM Menu';
    
    db.query(queryOrder, [req.params.id], (err, orderResult) => {
        if (err || orderResult.length === 0) {
            return res.status(404).send("Pesanan tidak ditemukan.");
        }
        db.query(queryMenus, (err, menuResults) => {
            if (err) return res.status(500).send("Gagal memuat data menu.");
            res.render('orders/edit', { 
                order: orderResult[0], 
                menus: menuResults 
            });
        });
    });
});

// Update: Simpan perubahan pesanan
router.post('/orders/update/:id', (req, res) => {
    const { menu_id, jumlah_pesanan, total_harga, status } = req.body;
    const query = 'UPDATE Orders SET menu_id = ?, jumlah_pesanan = ?, total_harga = ?, status = ? WHERE id = ?';
    db.query(query, [menu_id, jumlah_pesanan, total_harga, status, req.params.id], (err) => {
        if (err) {
            console.error("Gagal memperbarui pesanan:", err);
            return res.status(500).send("Gagal memperbarui data pesanan.");
        }
        res.redirect('/orders');
    });
});

// Delete: Hapus pesanan
router.get('/orders/delete/:id', (req, res) => {
    const query = 'DELETE FROM Orders WHERE id = ?';
    db.query(query, [req.params.id], (err) => {
        if (err) {
            console.error("Gagal menghapus pesanan:", err);
            return res.status(500).send("Gagal menghapus data pesanan.");
        }
        res.redirect('/orders');
    });
});

module.exports = router;