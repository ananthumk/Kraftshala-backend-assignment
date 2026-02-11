const User = require('../modules/user/model/user.model')
const jwt = require('jsonwebtoken')

const authMiddleware = async(req, res, next) => {
    try {
        const authHeader = req.headers.authorization 
        const token = authHeader.split(' ')[1]

        if(!token){
            const error = new Error('No token provided')
            error.status = 401 
            throw error
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findByPk(decoded.userId)
        
        if(!user){
            const error = new Error('token is not valid')
            error.status = 401
            throw error
        }

        req.user = user
        next()
    } catch (error) {
        next(new Error('No valid token'))
    }
}

module.exports = authMiddleware