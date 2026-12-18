import Link from "next/link";
import { notFound } from "next/navigation";

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
}

export default async function UserPage({
                                           params,
                                       }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    if (response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        throw new Error("Не удалось загрузить пользователя");
    }

    const user: User = await response.json();

    return (
        <main>
            <Link href="/users">← Назад к пользователям</Link>

            <h1>{user.name}</h1>

            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
        </main>
    );
}