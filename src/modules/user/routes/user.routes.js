const express = require('express')
const { createUser, getUserById, login } = require('../interface/user.controller')
const authMiddleware = require('../../../middlewares/auth')
const {loginLimiter,apiLimiter} = require('../../../middlewares/rateLimit')
const router = express.Router()

router.post('/', createUser)
router.post('/login', loginLimiter, login)
router.get('/:id', authMiddleware, apiLimiter, getUserById)

module.exports = router