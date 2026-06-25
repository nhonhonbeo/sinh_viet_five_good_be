const express = require('express');
const router = express.Router();
const ApplicationController = require('./application.controller');

router.get('/student/:studentId', ApplicationController.getStudentApp);
router.post('/', ApplicationController.createApp);
router.post('/:id/submit', ApplicationController.submitApp);
router.get('/officer', ApplicationController.getOfficerList);

module.exports = router;