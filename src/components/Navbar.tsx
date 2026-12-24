import Link from "next/link";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand">
          <span className="brand-dot" />
          <span>PulseShop</span>
        </Link>
        <nav className="nav-links">
          <Link href="/">Store</Link>
          <Link href="/search">Search</Link>
          <Link href="/checkout">Checkout</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/login" className="btn" style={{ padding: "8px 14px" }}>
            Sign In
          </Link>
        </nav>
      </div>
    </header>
  );
}
