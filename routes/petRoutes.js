const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');

router.get('/', petController.index);
router.post('/pets', petController.store);
router.delete('/pets/:id', petController.destroy);

module.exports = router;
