import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "sajjad@inkboard.dev" },
    update: {},
    create: {
      name: "Sajjad",
      email: "sajjad@inkboard.dev",
      password: "temporary-plain-password", // we hash this in auth lesson
      posts: {
        create: [
          {
            title: "What I learned in React",
            excerpt: "Props, state, and lifting state finally make sense.",
            content:
              "Full content coming soon. This post is stored in PostgreSQL.",
          },
          {
            title: "Why I started Next.js",
            excerpt: "I want one project that teaches full stack for real.",
            content: "Inkboard is my learning lab for full-stack development.",
          },
          {
            title: "My plan for Inkboard",
            excerpt: "Posts, auth with JWT, Prisma, upload, then deploy.",
            content: "We will add auth, CRUD, upload, and deploy step by step.",
          },
        ],
      },
    },
  })

  console.log("Seeded user:", user.email)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })