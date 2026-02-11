const express = require('express')
const { createMeeting, getMeetingById, updateMeeting, deleteMeeting, getAllMeeting } = require('../interface/meeting.controller')
const router = express.Router()
const {apiLimiter} = require('../../../middlewares/rateLimit')
const authMiddleware = require('../../../middlewares/auth')

router.post('/', authMiddleware, apiLimiter, createMeeting)
router.get('/', authMiddleware, apiLimiter, getAllMeeting)
router.get('/:id', authMiddleware, apiLimiter, getMeetingById)
router.put('/:id', authMiddleware, apiLimiter, updateMeeting)
router.delete('/:id', authMiddleware, apiLimiter, deleteMeeting)

module.exports = router