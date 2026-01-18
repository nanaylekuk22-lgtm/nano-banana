import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-yellow-100 bg-card py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍌</span>
            <span className="text-xl font-bold text-foreground">Banana Editor</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            <Link href="#editor" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Editor
            </Link>
            <Link href="#showcase" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Showcase
            </Link>
            <Link href="#faq" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              FAQ
            </Link>
            <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Terms
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Banana Editor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
