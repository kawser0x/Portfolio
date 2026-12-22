import Link from "next/link";
export default function NotFound() {
  return (
    <section className="wrap section study">
      <div className="eyebrow">404</div>
      <h1>Page not found</h1>
      <p>That address doesn’t match a page on this portfolio.</p>
      <Link className="button" href="/">
        Back home
      </Link>
    </section>
  );
}
