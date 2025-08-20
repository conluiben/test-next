import Link from "next/link";

export default async function PostsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    // This forces SSR by disabling cache
    cache: "no-store",
  });

  const posts = await res.json();

  return (
    <div>
      <h1>Server-Side Rendered Posts</h1>
      <ul>
        {posts.slice(0, 5).map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
      <p>Click the link below to view the About:</p>
      <Link href="/about"></Link>
    </div>
  );
}
