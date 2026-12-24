import type { GetServerSideProps } from "next";
import ProductCard from "@/components/ProductCard";
import { DEMO_PRODUCTS, Product } from "@/lib/mockDb";

interface HomeProps {
  products: Product[];
  runtimeConfig: {
    storeEnv: string;
    app_secret: string;
    supportEmail: string;
  };
}

export default function HomePage({ products, runtimeConfig }: HomeProps) {
  return (
    <main className="container">
      <section className="hero">
        <div>
          <span className="pill">PulseShop v0.9.1 &middot; Demo Storefront</span>
          <h1>Modern hardware, built for security demos.</h1>
          <p>
            Browse products, search the catalog, sign in for a demo session, or inspect
            checkout &amp; admin endpoints. Powered by Next.js Pages Router for SecureForge
            live and static validation.
          </p>
          <form action="/search" method="GET" className="search-bar">
            <input
              type="text"
              name="q"
              className="input"
              placeholder="Search products (e.g. Watch, Audio, SSD)..."
            />
            <button type="submit" className="btn">
              Search
            </button>
          </form>
        </div>

        <div className="panel" style={{ margin: 0 }}>
          <div className="muted" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Quick Demo Links
          </div>
          <div style={{ display: "grid", gap: 10, marginTop: 12, fontSize: 14 }}>
            <a href="/api/health" className="code-box">GET /api/health</a>
            <a href="/api/me" className="code-box">GET /api/me (401 baseline)</a>
            <a href="/api/admin" className="code-box">GET /api/admin (200 open)</a>
            <a href="/api/export" className="code-box">GET /api/export (200 open)</a>
            <a href="/.well-known/jwks.json" className="code-box">GET /.well-known/jwks.json</a>
            <div className="muted" style={{ fontSize: 12 }}>
              Env: <code>{runtimeConfig.storeEnv}</code> &middot; {runtimeConfig.supportEmail}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 style={{ margin: "12px 0 6px", fontSize: 22 }}>Featured Catalog</h2>
        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

// Pages Router getServerSideProps emits <script id="__NEXT_DATA__"> on every SSR load.
// Includes a strictly synthetic secret to demonstrate vibecode_scanner's __NEXT_DATA__ check.
export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  return {
    props: {
      products: DEMO_PRODUCTS,
      runtimeConfig: {
        storeEnv: "demo-staging",
        app_secret: "pulseshop_next_data_demo_secret_998877",
        supportEmail: "demo-support@pulseshop.example",
      },
    },
  };
};
