import { Post } from '@/app/types/post'

type PostcardProps = {
    post: Post
}

const PostCard = ({post}: PostcardProps) => {
  return (
    <article className='rounded-lg border p-5'>
       <p className='text-sm text-gray-500 '>
        {post.author} . {post.createdAt}
       </p>

       <h2 className='mt-2 text-xl font-semibold'>
        <link href={`/posts/${post.id}`} className='hover:underline'>{post.title}</link>
       </h2>

       <p className='mt-2 text-gray-600'>{post.excerpt}</p>
    </article>
  )
}

export default PostCard
