const router = require('express').Router();
const { addReview, getDoctorReviews } = require('../controllers/reviewController');
const authMiddleware = require('../middleware/authMiddleware');

// Add a review (only patients who attended session)
router.post('/', authMiddleware, addReview);

// Get all reviews for a doctor
router.get('/:doctorId', getDoctorReviews);

module.exports = router;
