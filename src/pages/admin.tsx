import { DEMO_ORDERS } from "@/lib/mockDb";

export default function AdminPage() {
  return (
    <main className="container" style={{ paddingTop: 28, paddingBottom: 48 }}>
      <div className="panel">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ margin: 0 }}>Admin Operations Console</h1>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              Synthetic read-only order view intentionally exposed without auth for{" "}
              <code>jwt_auth</code> control-gate and <code>vibecode_scanner</code> demonstrations.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="/api/export" className="btn btn-secondary">Export JSON</a>
            <a href="/api/invoice?file=sample_invoice.pdf" className="btn btn-secondary">Sample Invoice</a>
          </div>
        </div>

        <table className="table" style={{ marginTop: 20 }}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_ORDERS.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.item}</td>
                <td>${order.total}</td>
                <td><span className="badge">{order.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
