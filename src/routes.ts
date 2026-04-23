import {Router} from 'express';
import UserController from './controllers/UserController.js';

const router = Router();
const userController = new UserController();

router.post('/user', userController.createUser);
router.get('/users', userController.getAllUsers);

export default router;