import Link from "next/link";
import { notFound } from "next/navigation";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export default async function PostPage({
                                           params,
                                       }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    if (response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        throw new Error("Не удалось загрузить пост");
    }

    const post: Post = await response.json();

    return (
        <main>
            <Link href="/posts">← Назад к постам</Link>

            <h1>{post.title}</h1>

            <p>{post.body}</p>

            <p>Author ID: {post.userId}</p>
        </main>
    );
}
