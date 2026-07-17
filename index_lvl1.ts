
interface User {
    id: number;
    username: string;
    role: "admin" | "guest";
    email?: string;
}

const activeUser: User = {
    id: 1,
    username: "Anna",
    role: "admin",
    location: "Spain"
};

console.log(`User ${activeUser.username} has logged is as an ${activeUser.role}.`);
