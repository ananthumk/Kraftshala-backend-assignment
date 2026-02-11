const {DataTypes} = require('sequelize')
const sequelize = require('../../../config/database')
const User = require('../../user/model/user.model')

const Meeting = sequelize.define('Meeting', {
    title: {type: DataTypes.STRING, allowNull: false},
    startTime: {type: DataTypes.DATE, allowNull: false},
    endTime: {type: DataTypes.DATE, allowNull: false},
    userId: {type: DataTypes.INTEGER, references: {model: User, key: 'id'}}
})

User.hasMany(Meeting)
Meeting.belongsTo(User)

module.exports = Meeting; 