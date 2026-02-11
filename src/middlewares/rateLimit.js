const rateLimit = require('express-rate-limit')

const loginLimiter = rateLimit({
    windowMs: 15*60*1000,
    max:5 ,
    message: 'Too many attempts! try again',
    standardHeaders: true,
    legacyHeaders: false
})

const apiLimiter = rateLimit({
    windowMs: 15*60*1000,
    max: 100,
    message: 'Too many requests. Slow down',
    standardHeaders: true,
    legacyHeaders: false
})

module.exports = {loginLimiter, apiLimiter}