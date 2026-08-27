import Container from "@/app/components/ui/Container"
import { prisma } from "@/app/lib/prisma"
import Link from "next/link"

type Props = {
  params: Promise<{ id: string }>
}

export default async function PostDetailPage({ params }: Props) {
  const { id } = await params
const post = await prisma.post.findUnique({
    where: { id },
    include: { author: true },
  })


  if (!post) {
    return (
      <Container>
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Link href="/posts" className="mt-4 inline-block underline">
          Back to posts
        </Link>
      </Container>
    )
  }

  return (
    <Container>
      <p className="text-sm text-gray-500">
        {post.author} · {post.createdAt}
      </p>
      <h1 className="mt-2 text-3xl font-bold">{post.title}</h1>
      <p className="mt-4 text-lg text-gray-700">{post.excerpt}</p>

      <Link href="/posts" className="mt-8 inline-block underline">
        ← Back to posts
      </Link>
    </Container>
  )
}