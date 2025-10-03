const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const travelLogController = require('../controllers/travelLogController');


router.use(auth);

router.get('/', travelLogController.getTravelLogs);
router.post('/', travelLogController.createTravelLog);
router.put('/:id', travelLogController.updateTravelLog);
router.delete('/:id', travelLogController.deleteTravelLog);

module.exports = router; 