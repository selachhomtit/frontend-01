import { PostResponse } from "@/app/lib/posts";
import  PostCard  from "@/app/components/PostCard";
import Link from "next/link";

async function fetchPosts() {
  const BASE_API = process.env.NEXT_PUBLIC_API_URL;
  const data = await fetch(`${BASE_API}posts`);
  const posts: PostResponse[] = await data.json();
  return posts;
}

export default async function Home() {
  const posts = await fetchPosts();

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {
        posts.map((post) => (
          <Link
            key={post.id}
            href={`/dashboard/blog/${post.id}`}
            className="block" // Ensure Link behaves like a block for the card
          >
            <PostCard
              userId={post.userId}
              id={post.id}
              title={post.title}
              body={post.body}
            />
          </Link>
        ))}
    </div>
  );
}