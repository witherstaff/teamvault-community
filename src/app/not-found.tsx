import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="tv-marketing tv-signin">
      <main className="tv-signin-box">
        <h1 className="tv-h2">Page not found</h1>
        <p className="tv-body">The address may be mistyped, or the page may have moved.</p>
        <Link href="/" className="tv-btn tv-btn-primary">
          Go to the home page
        </Link>
      </main>
    </div>
  )
}
