import Container from "../components/ui/Container"
import PostList from "../components/posts/PostList"
import { fakePost } from "../lib/fake-post"

export default function PostsPage() {
  return (
    <Container>
      <h1 className="text-3xl font-bold">Posts</h1>
      <p className="mt-2 mb-8 text-gray-600">
        All posts (fake data for now — database comes next).
      </p>

      <PostList posts={fakePost} />
    </Container>
  )
}