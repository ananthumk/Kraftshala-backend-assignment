const { validateUserInput, validateLogin } = require("../dto/user.dto")
const userService = require("../service/user.service")

exports.createUser = async (req, res, next) => {
    try {
        const data = validateUserInput(req.body)
        const user = await userService.create(data)
        res.status(201).json(user)
    } catch (error) {
       next(error) 
    }
}

exports.getUserById = async (req, res, next) => {
    try {
        const user = await userService.findById(req.params.id)
        res.status(200).json(user)
    } catch (error) {
        next(error)
    }
}

exports.login = async (req, res, next) => {
    try {
        const data = validateLogin(req.body)
        const {user, token} = await userService.login(data)
        res.status(200).json({user, token})
    } catch (error) {
        next(error)
    }
}