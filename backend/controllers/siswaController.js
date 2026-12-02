const db = require('../db.js');

//create - menambahkan data siswa
exports.createSiswa = (req, res) => {
    const {nama, alamat, tanggalLahir, jurusan} = req.body;
    db.query (
        'INSERT INTO siswa (nama, alamat, tanggalLahir, jurusan) VALUES (?,?,?,?)',
        [nama, alamat, tanggalLahir, jurusan],
        (err, result) => {
            if (err) return  res.status(400).json({error: err.message});
            res.json({message: 'Siswa berhasil ditambahkan', id : result.insertId});
        }
    )
}

//show - menampilkan semua data siswa
exports.getAllSiswa =(req,res)=> {
    db.query (
        'select * from siswa',
        (err, result) => {
            if (err) return  res.status(400).json({error: err.message});
            res.json(result);
        }
    )
}

//lihat data berdasarkan ID
exports.getSiswaById=(req,res)=>{
    const {idSiswa} = req.params

    db.query (
        'select * from siswa where idSiswa= ?',
        [idSiswa],
        (err,result)=>{
            if (err) return res.status(400).json({error:err.message});
            if (result.length===0) return res.status(404).json({message:'Siswa tidak ditemukan'})
            res.json(result[0])
        }
    )
}

//update produk by Id
exports.updateSiswa = (req,res)=>{
    const {idSiswa}=req.params;
    const {nama, alamat, tanggalLahir, jurusan} = req.body;

    db.query (
        'update siswa set nama=?, alamat=?, tanggalLahir=?, jurusan=? where idSiswa=?',
        [nama, alamat, tanggalLahir, jurusan, idSiswa],
        (err,result)=>{
            if (err) return res.status(400).json({error:err.message});
            res.json({message:'Data berhasil diupdate'});
        }
    )
}

exports.deleteSiswa = (req,res)=>{
    const {idSiswa}=req.params;
    db.query (
        'delete from siswa where idSiswa=?',
        [idSiswa],
        (err,result)=>{
            if (err) return res.status(400).json({error:err.message});
            res.json({message:'Data berhasil dihapus'});
        }
    )
}