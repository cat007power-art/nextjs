import Link from "next/link";

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
}

export default async function UsersPage() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error("failed to load users");
    }

    const users: User[] = await response.json();

    return (
        <main>
            <h1>Users</h1>

            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <Link href={`/users/${user.id}`}>
                            {user.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}