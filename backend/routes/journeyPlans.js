const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const journeyPlanController = require('../controllers/journeyPlanController');


router.use(auth);

router.get('/', journeyPlanController.getJourneyPlans);
router.post('/', journeyPlanController.createJourneyPlan);
router.put('/:id', journeyPlanController.updateJourneyPlan);
router.delete('/:id', journeyPlanController.deleteJourneyPlan);

module.exports = router; 