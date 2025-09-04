const express = require('express');
const {generatenewSHORTURL,handleGetAnalytics} = require('../controllers/url')
const router = express.Router();
router.post('/',generatenewSHORTURL);
router.get('/analytics/:shortId',handleGetAnalytics);
module.exports = router;