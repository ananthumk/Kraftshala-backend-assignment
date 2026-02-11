const { validateTimeRange } = require("../../../utils/date.utils")

function validateAddMeeting(data){

    if(!data.title || typeof data.title !== 'string'){
        throw new Error('Title is required and must be string')
    }

    

    validateTimeRange(data.startTime, data.endTime)

    return data
}

function validateUpdateMeeting(data){
    if(!data.title || typeof data.title !== 'string'){
        throw new Error('Title is required and must be string')
    }

    if(data.startTime && data.endTime){
        validateTimeRange(data.startTime, data.endTime)
    }

    return data
}

module.exports = { validateAddMeeting, validateUpdateMeeting} 