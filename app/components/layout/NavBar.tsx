import Link from "next/link"

function NavBar() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-3xl items-center gap-4 px-4 py-4">
        <Link href="/">Inkboard</Link>
        <link href="/posts">Posts</link>
        <Link href="/About">About</Link>
        <Link href="/login" className="ml-auto">Login</Link>
      </nav>
    </header>
  )
}

export default NavBar
