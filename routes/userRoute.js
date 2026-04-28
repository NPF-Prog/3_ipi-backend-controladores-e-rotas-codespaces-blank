import { createUser , getUsers } from "../controllers/userController.js";
import express from 'express'

const userRoute = express()

userRoute.get('/', getUsers)
userRoute.post('/', createUser)

export default userRoute