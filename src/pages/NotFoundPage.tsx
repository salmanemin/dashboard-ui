import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div style={{ textAlign: "center", padding: "90px 20px" }}>
      <div className="eyebrow">NOT FOUND</div>
      <h1 style={{ fontSize: 35, margin: 0 }}>This page wandered off.</h1>
      <p className="muted">The link may be out of date or the record doesn’t exist in this sample data.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 12 }}>Back to overview</Link>
    </div>
  );
}
