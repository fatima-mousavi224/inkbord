import PostList from "../components/posts/PostList";
import Container from "../components/ui/Container";
import { prisma } from "../lib/prisma";


export default async function PostPage () {
  const postsFromDb =await prisma.post.findMany({
    where: { published: true },
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  const posts = postsFromDb.map((post: (typeof postsFromDb)[number]) => ({
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    author: post.author.name,
    createdAt: post.createdAt.toISOString().slice(0, 10),
  }))

  return (
    <Container>
      <h1 className="text-3xl font-bold">Posts</h1>
      <p className="mt-2 mb-8 text-gray-600">
        Loaded from PostgreSQL with Prisma.
      </p>
      <PostList posts={posts} />
    </Container>
  )


}