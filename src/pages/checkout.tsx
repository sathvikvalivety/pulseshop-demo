export default function CheckoutPage() {
  return (
    <main className="container" style={{ maxWidth: 640, paddingTop: 32, paddingBottom: 48 }}>
      <div className="panel">
        <h1 style={{ marginTop: 0 }}>Checkout &amp; Billing Profile</h1>
        <p className="muted">
          Intentionally omits an anti-CSRF hidden token on this state-changing form so{" "}
          <code>owasp_web</code> flags missing CSRF protection.
        </p>

        <form action="/api/profile" method="POST" style={{ display: "grid", gap: 14 }}>
          <div>
            <label htmlFor="displayName" className="muted" style={{ display: "block", marginBottom: 6 }}>
              Full Name
            </label>
            <input
              id="displayName"
              name="displayName"
              type="text"
              className="input"
              defaultValue="Demo Shopper"
            />
          </div>
          <div>
            <label htmlFor="email" className="muted" style={{ display: "block", marginBottom: 6 }}>
              Billing Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              defaultValue="demo@pulseshop.example"
            />
          </div>
          <div>
            <label htmlFor="shippingNote" className="muted" style={{ display: "block", marginBottom: 6 }}>
              Shipping Note
            </label>
            <input
              id="shippingNote"
              name="shippingNote"
              type="text"
              className="input"
              defaultValue="Leave at front desk"
            />
          </div>
          <button type="submit" className="btn">
            Save Billing Profile
          </button>
        </form>
      </div>
    </main>
  );
}
