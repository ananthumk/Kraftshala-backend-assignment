const User = require("../model/user.model")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

class UserService{
    async create(data){
        data.password = await bcrypt.hash(data.password, 10)
        const user = await User.create(data)

        const token = jwt.sign({
            userId: user.id},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        )

        const {password, ...userResponse} = user.toJSON()

        return {
            user: userResponse,
            token
        }
    }

    async findById(id){
        const user = await User.findByPk(id)
        
        if(!user){ 
            const error = new Error('User not found')
            error.status = 404 
            throw error
        }

        return user
    }

    async login(data){
        const user = await User.findOne({where: {email: data.email}})

        if(!user){
            const error = new Error('User not found')
            error.status = 401
            throw error
        }

        const isMatch = await bcrypt.compare(data.password, user.password)
        if(!isMatch){
            const error = new Error('Invalid password')
            error.status = 401
            throw error
        }

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN
        })

        return { user: {id: user.id, name: user.name, email: user.email}, token}
    }
}

module.exports = new UserService() 