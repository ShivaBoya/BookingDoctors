const router = require('express').Router();
const { bookSession, getSessions, updateSessionStatus } = require('../controllers/sessionController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, bookSession);
router.get('/:userId', authMiddleware, getSessions);
router.put('/:id', authMiddleware, updateSessionStatus);

module.exports = router;
