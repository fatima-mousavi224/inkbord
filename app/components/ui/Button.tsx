import Link from "next/link";

type ButtonProps = {
    href ?: string;
    children : React.ReactNode;
    variant ?: "primary" | "secondrey"
}


const Button = ({href, children, variant = "primary"} : ButtonProps) => {

    const className = variant === "primary" ? "rounded bg-black px-4 py-2 text-white" : "rounded border px-4 py-2"

    if(href ) {
       return (
        <Link href={href} className={className}>{children}</Link>
       )
    }

  return (
    <div>
      
    </div>
  )
}

export default Button
