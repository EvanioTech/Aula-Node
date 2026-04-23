import express, {type Request, type Response}  from 'express';
import UserService from '../service/UserService.js';





class UserController {
    createUser(req: Request, res: Response) {
        const userService = new UserService(); 
        // service tem que ser instanciado dentro da minha class de controle
        const body = req.body;
        userService.createUser(body.name, body.age); 
        //chama o metodo da classe e body esta recebendo a requisição do cliente, ou seja, os dados que o cliente esta enviando para a minha api

        res.status(201).json({message: 'User created successfully'});
    }
}

export default UserController;