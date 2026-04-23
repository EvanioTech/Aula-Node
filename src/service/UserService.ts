

const db = [
    {
        name: 'John Doe',
        email: 'john.doe@example.com',
    }
]

class UserService {
    createUser(name: string, email: string) {
        db.push({ name, email });
        console.log(db);
    }
    getAllUsers =() => {
        return db;
    }
}

export default UserService;