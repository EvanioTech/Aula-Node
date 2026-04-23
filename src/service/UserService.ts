 export interface User {
    name: string;
    email: string;
}

const db = [
    {
        name: 'John Doe',
        email: 'john.doe@example.com',
    }
]

class UserService {
    bd: User []

    constructor(database: User[] = db) {
        this.bd = database;
    }
    createUser(name: string, email: string) {
        this.bd.push({ name, email });
        console.log(this.bd);
    }
    getAllUsers =() => {
        return this.bd;
    }
}

export default UserService;