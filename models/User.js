import { DataTypes } from 'sequelize'
import sequelize from '../config/db.js'

const User = sequelize.define(
    'User',
    {
        nome:{
            type: DataTypes.STRING,
            allowNull: false
        },
        email:{
            type: DataTypes.STRING,
            allowNull: true
        }
    }
)

// sequelize.sync({alter: true})

export default User