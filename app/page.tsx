import PostList from "./components/posts/PostList"
import Button from "./components/ui/Button"
import Container from "./components/ui/Container"
// import { fakePost } from "./lib/fake-post"
import { prisma } from "./lib/prisma"

export default async function HomePage() {
  // const latestPosts = fakePost.slice(0, 2)

  const postsFromDb = await prisma.post.findMany({
  where: { published: true },
  include: { author: true },
  orderBy: { createdAt: "desc" },
  take: 2,
})

  return (
    <Container>
      <h1 className="text-4xl font-bold">Inkboard</h1>
      <p className="mt-3 text-gray-600">
        Write. Share. Learn full stack with one real project.
      </p>

      <div className="mt-6 flex gap-3">
        <Button href="/posts">View posts</Button>
        <Button href="/about" variant="secondrey">
          About
        </Button>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold">Latest posts</h2>
        <PostList posts={postsFromDb} />
      </section>
    </Container>
  )
}