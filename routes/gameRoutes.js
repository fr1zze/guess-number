const express = require('express')
const router = express.Router()
const controller = require('../controllers/gameController')
const numberCheck = require('../middleware/numberCheck')

router.get('/new', controller.newGame)
router.get('/guess', numberCheck, controller.guessNumber)

module.exports = router
