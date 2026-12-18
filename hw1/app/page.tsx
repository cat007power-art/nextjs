import Link from "next/link";

export default function HomePage() {
  return (
      <main>
        <h1>Homework 1</h1>

        <h2>JSONPlaceholder</h2>

        <nav>
          <ul>
            <li>
              <Link href="/users">Users</Link>
            </li>

            <li>
              <Link href="/posts">Posts</Link>
            </li>

            <li>
              <Link href="/comments">Comments</Link>
            </li>
          </ul>
        </nav>
      </main>
  );
}
