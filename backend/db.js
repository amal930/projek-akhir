const mysql = require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password: 'admin',
    database: 'siswa1_db'
});

db.connect((err)=>{
    if (err) throw err;
    console.log('Koneksi database berhasil!!! ');
    
});

module.exports=db;