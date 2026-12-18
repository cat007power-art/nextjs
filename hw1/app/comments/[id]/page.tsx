import Link from "next/link";
import { notFound } from "next/navigation";

interface Comment {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}

export default async function CommentPage({
                                              params,
                                          }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/comments/${id}`
    );

    if (response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        throw new Error("Не удалось загрузить комментарий");
    }

    const comment: Comment = await response.json();

    return (
        <main>
            <Link href="/comments">
                ← Назад к комментариям
            </Link>

            <h1>{comment.name}</h1>

            <p>Email: {comment.email}</p>

            <p>{comment.body}</p>

            <p>Post ID: {comment.postId}</p>
        </main>
    );
}
