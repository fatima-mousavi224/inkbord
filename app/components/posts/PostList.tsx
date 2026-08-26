import { Post } from "@/app/types/post"
import PostCard from "./PostCard"

type PostListProps = {
    posts: Post[]
}



const PostList = ({posts}: PostListProps) => {

    if(posts.length === 0) {
        return (
            <div className="rounded-lg border border-dashed p-8 text-center text-gray-500">
                No posts yet. Create your first post soon.
            </div>
        )
    }
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post}/>
      ))}
    </div>
  )
}

export default PostList
