import type { GetServerSideProps } from "next";
import ProductCard from "@/components/ProductCard";
import { DEMO_PRODUCTS, Product, demoFixturesEnabled } from "@/lib/mockDb";

interface SearchProps {
  query: string;
  fixturesActive: boolean;
  matches: Product[];
}

export default function SearchPage({ query, fixturesActive, matches }: SearchProps) {
  return (
    <main className="container" style={{ paddingTop: 28 }}>
      <h1 style={{ margin: "0 0 12px" }}>Product Search</h1>
      <form action="/search" method="GET" className="search-bar" style={{ marginBottom: 20 }}>
        <input
          type="text"
          name="q"
          defaultValue={query}
          className="input"
          placeholder="Search PulseShop catalog..."
        />
        <button type="submit" className="btn">
          Search
        </button>
      </form>

      {query && (
        <div className="panel" style={{ margin: "0 0 24px" }}>
          <span className="muted">Showing results for: </span>
          {/* Intentional reflected demo sink when ENABLE_DEMO_FIXTURES != "false".
              Plain <script> is blocked by src/middleware.ts (403 WAF demo),
              while double-encoded payloads bypass the edge check. */}
          {fixturesActive ? (
            <strong dangerouslySetInnerHTML={{ __html: query }} />
          ) : (
            <strong>{query}</strong>
          )}
        </div>
      )}

      {matches.length === 0 ? (
        <div className="panel">
          <p className="muted" style={{ margin: 0 }}>
            No demo products matched your query. Try &ldquo;Watch&rdquo;, &ldquo;Audio&rdquo;, or &ldquo;SSD&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid">
          {matches.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export const getServerSideProps: GetServerSideProps<SearchProps> = async ({ query }) => {
  const q = typeof query.q === "string" ? query.q : "";
  const lower = q.toLowerCase();
  const matches = q
    ? DEMO_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower)
      )
    : DEMO_PRODUCTS;

  return {
    props: {
      query: q,
      fixturesActive: demoFixturesEnabled(),
      matches,
    },
  };
};
