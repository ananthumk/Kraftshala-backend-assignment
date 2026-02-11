const { validateAddMeeting, validateUpdateMeeting } = require("../dto/meeting.dto")
const meetingService = require("../service/meeting.service")

exports.createMeeting = async(req, res, next)=> {
    try {
        const data = validateAddMeeting(req.body)
        const userId = req.user.id
        console.log(userId)
        const meeting = await meetingService.create(data, userId)
        res.status(201).json(meeting)
    } catch (error) {
        next(error)
    }
}

exports.getAllMeeting = async(req, res, next) => {
    try {
        const userId = req.user.id
        const meetings = await meetingService.findAllMeeting(req.query, userId)
        res.status(200).json(meetings)
    } catch (error) {
        next(error)
    }
}

exports.getMeetingById = async(req, res, next) => {
    try {
        const meeting = await meetingService.findById(req.params.id)
        res.status(200).json(meeting)
    } catch (error) {
        next(error)
    }
}

exports.updateMeeting = async (req, res, next) => {
    try {
        validateUpdateMeeting(req.body)
        const userId = req.user.id
        const meeting = await meetingService.updateMeeting(req.params.id, req.body, userId)
        res.status(200).json(meeting)
    } catch (error) {
        next(error)
    }
}

exports.deleteMeeting = async(req, res, next) => {
    try {
        await meetingService.deleteMeeting(req.params.id)
        res.status(204).json({message: 'Meeting deleted'})
    } catch (error) {
        next(error)
    }
}