import express from 'express';
import { me, userLogin, userLogout, userRegister } from '../controllers/userController.js';
import { verifyUser } from '../middlewares/authMiddleware.js';

const userRouter = express.Router();

userRouter.post('/api/register', userRegister);
userRouter.post('/api/login', userLogin);
userRouter.get('/api/me', verifyUser, me);
userRouter.post('/api/logout', verifyUser, userLogout);

export default userRouter;