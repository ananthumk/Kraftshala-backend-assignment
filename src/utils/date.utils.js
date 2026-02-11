function validateTimeRange(startTime, endTime){
    const start = new Date(startTime)
    const end = new Date(endTime)

    if(isNaN(start) || isNaN(end)){
        throw new Error('Invalid Date format')
    }

    if(start >= end){
        throw new Error('StartTime must be before endTime')
    }

    return {start, end}
}

module.exports = {validateTimeRange} 