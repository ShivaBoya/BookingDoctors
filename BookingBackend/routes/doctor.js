const router = require('express').Router();
const { getDoctors, getDoctorProfile, updateProfile } = require('../controllers/doctorController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', getDoctors);
router.get('/:id', getDoctorProfile);
router.put('/:id', authMiddleware, updateProfile);

module.exports = router;
