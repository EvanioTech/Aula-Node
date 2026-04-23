
import express, {type Request, type Response}  from 'express';
import UserController from './controllers/UserController.js';


const userController = new UserController();
const server = express();

server.use(express.json());


server.get('/', (req :Request, res :Response) => {
    
  res.status(200).json({message: 'Dio Bank Api'});
});

server.post('/user', (req :Request, res :Response) => {
    userController.createUser(req, res);
});


server.listen(5000, () => {
  console.log('Server is running on port 5000');
});