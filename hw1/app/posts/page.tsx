import Link from "next/link";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export default async function PostsPage() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
        throw new Error("failed to load posts");
    }

    const posts: Post[] = await response.json();

    return (
        <main>
            <h1>Posts</h1>

            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link href={`/posts/${post.id}`}>
                            {post.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}