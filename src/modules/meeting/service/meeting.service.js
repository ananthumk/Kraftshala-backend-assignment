const { Op } = require("sequelize");
const Meeting = require("../model/meeting.model");
const User = require("../../user/model/user.model");

class MeetingService {
    async hasConflict(userId, startTime, endTime, excludeId = null) {
        const where = {
            userId,
            startTime: { [Op.lt]: endTime },
            endTime: { [Op.gt]: startTime }
        }


        if (excludeId) {
            where.id = { [Op.ne]: excludeId }
        }

        const conflict = await Meeting.findOne({ where })
        return !!conflict
    }
   
    async create(data, userId){
        if (await this.hasConflict(userId, data.startTime, data.endTime)){
            const error = new Error('Time slot already booked')
            error.status = 400 
            throw error
        }

        return await Meeting.create({...data, userId})
    }

    async findAllMeeting(filters = {}, userId){
        const where = {userId}

        if(filters.userId && filters.userId === userId) {
            where.userId = filters.userId
        }

        if(filters.startDate){
            where.startTime = { [Op.gte]: new Date(filters.startDate) }
        }
        if(filters.endDate){
            where.endTime = { [Op.lte]: new Date(filters.endDate)}
        }

        const options = {
            where, 
            include: [User],
            order: [['startTime', 'ASC']]
        }

        const page = parseInt(filters.page || 1)
        const limit = Math.min(filters.limit || 10, 20)
        const offset = (page - 1) * limit

        options.limit = limit
        options.offset = offset

        const {count, rows} = await Meeting.findAndCountAll(options)

        return {
            meetings: rows,
            pagination: {
                page,
                limit, 
                total: count,
                pages: Math.ceil(count /limit)
            }
        }

    }

    async findById(id){
        const meeting = await Meeting.findByPk(id, {include: [User]})
        if(!meeting){
            const error = new Error('Meeting not found')
            error.status = 404 
            throw error
        }

        return meeting
    }

    async updateMeeting(id, data, userId){
        const meeting = await Meeting.findByPk(id, {where: {userId}})
        if(!meeting){
            const error = new Error('Meeting not found')
            error.status = 404 
            throw error
        }

        const startTime = data.startTime || meeting.startTime
        const endTime = data.endTime || meeting.endTime

        if(await this.hasConflict(userId, startTime, endTime, id)){
            const error = new Error('Time slot already been booked')
            error.status = 400 
            throw error
        }

        return await meeting.update(data) 
    }

    async deleteMeeting(id){
        const meeting = await Meeting.findByPk(id)
        if(!meeting){
            const error = new Error('Meeting not found')
            error.status = 404 
            throw error
        }

        await meeting.destroy()
        return { message: 'Message Deleted successfully'}
    }
}

module.exports = new MeetingService()