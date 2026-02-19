const express = require('express');
const router = express.Router();
const testController = require('../controllers/testController');
const auth = require('../middleware/auth');

router.post('/writing', auth, testController.submitWriting);
router.get('/writing', auth, testController.getWritingHistory);

router.post('/speaking', auth, testController.submitSpeaking);
router.get('/speaking', auth, testController.getSpeakingHistory);

router.post('/reading', auth, testController.submitReading);
router.get('/reading', auth, testController.getReadingHistory);

router.post('/listening', auth, testController.submitListening);
router.get('/listening', auth, testController.getListeningHistory);

module.exports = router;
