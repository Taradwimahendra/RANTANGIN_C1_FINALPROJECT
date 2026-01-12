const mysql = require('mysql2');

// Konfigurasi koneksi menggunakan environment variables dari file .env
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS, // Pastikan ini DB_PASS, bukan DB_PASSWORD
    database: process.env.DB_NAME
});

// Melakukan koneksi ke database
db.connect((err) => {
    if (err) {
        console.error('❌ Gagal menyambung ke database:', err.message);
        return;
    }
    console.log('✅ Terhubung ke database MySQL: rantangin_db');
});

module.exports = db;