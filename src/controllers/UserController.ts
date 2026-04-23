import express, {type Request, type Response}  from 'express';
const db = [
    {
        name: 'John Doe',
        age: '31',
    }
]

class UserController {
    createUser(req: Request, res: Response) {
        const body = req.body;
        db.push(body);
        console.log(db);
        res.status(201).json({message: 'User created successfully'});
    }
}

export default UserController;