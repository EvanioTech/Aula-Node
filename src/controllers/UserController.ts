import express, {type Request, type Response}  from 'express';
import UserService from '../service/UserService.js';





class UserController {

    userService: UserService;

    constructor() {
        this.userService = new UserService();
    }
    createUser(req: Request, res: Response) {
        const userService = new UserService(); 
        // service tem que ser instanciado dentro da minha class de controle
        const body = req.body;

        if (body.name === '' || body.email === '') {
            return res.status(400).json({message: 'Name and email are required'});
        } else if (!body.email || !body.name) {
            return res.status(400).json({message: 'Email is required'});
        } 

        userService.createUser(body.name, body.email); 
        //chama o metodo da classe e body esta recebendo a requisição do cliente, ou seja, os dados que o cliente esta enviando para a minha api

        res.status(201).json({message: 'User created successfully'});
    }
    getAllUsers(req: Request, res: Response) {
        const userService = new UserService();
        const users = userService.getAllUsers();
        res.status(200).json(users);
        console.log(users);
    }
}

export default UserController;