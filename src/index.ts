
import express, {type Request, type Response}  from 'express';
import UserController from './controllers/UserController.js';
import router from './routes.js';


const userController = new UserController();
const server = express();

server.use(express.json());
server.use(router);

server.get('/', (req: Request, res: Response) => {
    return res.status(200).json({message: 'DioBank API is running'});
});


server.listen(5000, () => {
  console.log('Server is running on port 5000');
});