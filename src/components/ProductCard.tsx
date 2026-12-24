import { Product } from "@/lib/mockDb";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card">
      <span className="badge">{product.badge}</span>
      <h3 style={{ margin: "4px 0 0", fontSize: 18 }}>{product.name}</h3>
      <div className="muted">{product.category}</div>
      <p className="muted" style={{ margin: "2px 0 8px", flex: 1 }}>
        {product.description}
      </p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="price">${product.price}</span>
        <a href={`/api/orders?id=1001`} className="btn btn-secondary" style={{ padding: "8px 12px" }}>
          Inspect Order
        </a>
      </div>
    </div>
  );
}
