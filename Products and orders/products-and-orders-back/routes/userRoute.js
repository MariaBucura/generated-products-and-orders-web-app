import express from 'express'
import { deleteUser, getUser, getUsers, updateName, updatePassword } from '../controllers/userController.js'

const userRouter = express.Router();

userRouter.put('/name/:id', updateName);
userRouter.get('/:id', getUser);
userRouter.delete('/:id', deleteUser);
userRouter.put('/password/:id', updatePassword);
userRouter.get('/all/users', getUsers);

export default userRouter;