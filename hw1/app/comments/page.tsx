import Link from "next/link";

interface Comment {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}

export default async function CommentsPage() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/comments"
    );

    if (!response.ok) {
        throw new Error("failed to load comments");
    }

    const comments: Comment[] = await response.json();

    return (
        <main>
            <h1>Comments</h1>

            <ul>
                {comments.map((comment) => (
                    <li key={comment.id}>
                        <Link href={`/comments/${comment.id}`}>
                            {comment.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}