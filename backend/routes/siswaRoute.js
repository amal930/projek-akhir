const express = require('express');
const router = express.Router ();
const siswaController = require('../controllers/siswaController.js');

router.post('/', siswaController.createSiswa);
router.get('/', siswaController.getAllSiswa);
router.get('/:idSiswa', siswaController.getSiswaById);
router.put('/:idSiswa', siswaController.updateSiswa);
router.delete('/:idSiswa', siswaController.deleteSiswa);



module.exports = router;