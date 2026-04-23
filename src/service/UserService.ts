

const db = [
    {
        name: 'John Doe',
        age: '31',
    }
]

class UserService {
    createUser(name: string, age: string) {
        db.push({ name, age });
        console.log(db);
    }
}

export default UserService;