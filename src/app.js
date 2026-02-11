const express = require('express')
const userRouter = require('./modules/user/routes/user.routes')
const meetingRouter = require('./modules/meeting/routes/meeting.routes')
const errorHandler = require('./middlewares/errorHandler')
const sequelize = require('./config/database')

const app = express()
app.use(express.json())

app.use('/api/user/', userRouter)
app.use('/api/meeting/', meetingRouter)

app.use(errorHandler)

app.get('/check', (req, res) => res.status(200).json({message: 'It is Working'}))

sequelize.sync({ alter: true}).then(() => {
    console.log('Database synced')
})

module.exports = app