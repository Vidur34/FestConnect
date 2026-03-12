const express = require('express');
const { getAllEvents, createEvent, getEventById, joinEvent, leaveEvent } = require('../controllers/eventController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();
router.use(authMiddleware);

router.get('/', getAllEvents);
router.post('/', createEvent);
router.get('/:id', getEventById);
router.post('/:id/join', joinEvent);
router.delete('/:id/leave', leaveEvent);

module.exports = router;
