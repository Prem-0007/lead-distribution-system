import Link from 'next/link';
import "./globals.css"
export default function Home() {
  return (
    <>
      <nav className="navbar">
        <h1>Prowider Mini</h1>
        <div className="nav-links">
          <Link href="/request-service">Request Service</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/test-tools">Test Tools</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="card">
          <h2>Lead Distribution System</h2>
          <p>
            Submit customer service requests and automatically distribute leads
            to providers.
          </p>
          <Link href="/request-service">
            <button>Get Started</button>
          </Link>
        </div>
      </section>
    </>
  );
}