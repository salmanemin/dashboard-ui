import { useMemo, useState, type FormEvent } from "react";
import { Box, Plus, Search, X } from "lucide-react";
import type { ProductRecord } from "@/data/mockData";
import { money, PageHeading, Status } from "@/components/common/DashboardPrimitives";
import { mockDashboardService } from "@/services/mockDashboardService";
import { useToast } from "@/components/layout/ToastContext";

const initialProducts = mockDashboardService.listProducts();
const categories = ["Accessories", "Audio", "Stationery", "Workspace"];

export function ProductsPage() {
  const [items, setItems] = useState<ProductRecord[]>(initialProducts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [status, setStatus] = useState("All status");
  const [editing, setEditing] = useState<ProductRecord | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const notify = useToast();

  const filtered = useMemo(
    () => items
      .filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(query.toLowerCase()))
      .filter((product) => category === "All categories" || product.category === category)
      .filter((product) => status === "All status" || product.status === status),
    [items, query, category, status],
  );

  const closeDialog = () => {
    setDialogOpen(false);
    setEditing(null);
  };

  const submitProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const price = Number(form.get("price"));
    const stock = Number(form.get("stock"));

    if (!name || price <= 0 || stock < 0) {
      notify("Enter a product name, a price above zero and a valid stock count.");
      return;
    }

    const product: ProductRecord = {
      id: editing?.id ?? `PRD-${String(Date.now()).slice(-4)}`,
      name,
      category: String(form.get("category")),
      price,
      stock,
      status: stock === 0 ? "Archived" : stock < 10 ? "Low stock" : "Active",
      sku: String(form.get("sku") || "NEW-SKU"),
    };
    setItems((current) => editing
      ? current.map((item) => item.id === editing.id ? product : item)
      : [product, ...current]);
    closeDialog();
    notify(editing ? "Product updated" : "Product added to local catalog");
  };

  return (
    <>
      <PageHeading
        eyebrow="CATALOG"
        title="Products"
        description="Keep your catalog, pricing and stock in order."
        action={<button className="btn btn-primary" onClick={() => { setEditing(null); setDialogOpen(true); }}><Plus size={15} />Add product</button>}
      />
      <div className="toolbar">
        <div className="search-wrap">
          <Search size={15} />
          <input className="input-control" aria-label="Search products" placeholder="Search products..." value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <select className="select-control" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter category">
          <option>All categories</option>
          {[...new Set([...categories, ...items.map((product) => product.category)])].filter((item) => item !== "All categories").map((item) => <option key={item}>{item}</option>)}
        </select>
        <select className="select-control" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter product status">
          <option>All status</option><option>Active</option><option>Low stock</option><option>Archived</option>
        </select>
        <span className="muted" style={{ fontSize: 11, marginLeft: "auto" }}>{filtered.length} products</span>
      </div>
      <section className="card">
        <div className="table-scroll">
          <table className="data-table">
            <thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id}>
                  <td><div className="person"><span className="product-swatch"><Box size={16} /></span><strong>{product.name}</strong></div></td>
                  <td style={{ fontFamily: "var(--app-font-mono)", fontSize: 10 }}>{product.sku}</td>
                  <td>{product.category}</td><td>{money(product.price)}</td><td>{product.stock} units</td>
                  <td><Status>{product.status}</Status></td>
                  <td><button className="btn" style={{ height: 29 }} onClick={() => { setEditing(product); setDialogOpen(true); }}>Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div style={{ padding: 40, textAlign: "center" }} className="muted">No products match these filters.</div>}
      </section>
      {dialogOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && closeDialog()}>
          <form
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-dialog-title"
            onSubmit={submitProduct}
            onKeyDown={(event) => event.key === "Escape" && closeDialog()}
          >
            <div className="modal-head">
              <h2 id="product-dialog-title">{editing ? "Edit product" : "Add product"}</h2>
              <button type="button" className="icon-btn" aria-label="Close dialog" onClick={closeDialog}><X size={17} /></button>
            </div>
            <div className="form-grid">
              <div className="field" style={{ gridColumn: "1/-1" }}>
                <label htmlFor="prod-name">Product name *</label>
                <input id="prod-name" name="name" className="input-control" defaultValue={editing?.name} required placeholder="e.g. Ceramic desk tray" autoFocus />
              </div>
              <div className="field"><label htmlFor="prod-price">Price *</label><input id="prod-price" name="price" className="input-control" defaultValue={editing?.price} type="number" min="0.01" step=".01" required /></div>
              <div className="field"><label htmlFor="prod-stock">Stock *</label><input id="prod-stock" name="stock" className="input-control" defaultValue={editing?.stock} type="number" min="0" required /></div>
              <div className="field">
                <label htmlFor="prod-category">Category</label>
                <select id="prod-category" name="category" className="select-control" defaultValue={editing?.category ?? "Accessories"}>
                  {categories.map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div className="field"><label htmlFor="prod-sku">SKU</label><input id="prod-sku" name="sku" className="input-control" defaultValue={editing?.sku} placeholder="ACC-NEW-01" /></div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn" onClick={closeDialog}>Cancel</button>
              <button className="btn btn-primary" type="submit">{editing ? "Save changes" : "Add product"}</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
