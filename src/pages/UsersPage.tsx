import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Eye, Filter, Plus, Search, Users } from "lucide-react";
import type { UserRecord } from "@/data/mockData";
import { Avatar, CardHeading, money, PageHeading, Status } from "@/components/common/DashboardPrimitives";
import { OrdersTable } from "@/components/tables/OrdersTable";
import { mockDashboardService } from "@/services/mockDashboardService";
import { useToast } from "@/components/layout/ToastContext";

const PAGE_SIZE = 6;
const sampleUsers = mockDashboardService.listUsers();

export function UsersPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All status");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<keyof UserRecord>("name");
  const [ascending, setAscending] = useState(true);
  const navigate = useNavigate();
  const notify = useToast();
  const filtered = useMemo(
    () => sampleUsers
      .filter((user) => `${user.name} ${user.email} ${user.id}`.toLowerCase().includes(query.toLowerCase()))
      .filter((user) => status === "All status" || user.status === status)
      .sort((a, b) => {
        const left = a[sort];
        const right = b[sort];
        const comparison = typeof left === "number" && typeof right === "number"
          ? left - right
          : String(left).localeCompare(String(right));
        return ascending ? comparison : -comparison;
      }),
    [query, status, sort, ascending],
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const sortBy = (key: keyof UserRecord) => {
    if (sort === key) setAscending((current) => !current);
    else {
      setSort(key);
      setAscending(true);
    }
    setPage(1);
  };

  const sortButton = (label: string, key: keyof UserRecord) => (
    <button className="table-sort-button" onClick={() => sortBy(key)} aria-label={`Sort by ${label}`}>
      {label} {sort === key ? (ascending ? "↑" : "↓") : "↕"}
    </button>
  );

  return (
    <>
      <PageHeading
        eyebrow="CUSTOMERS"
        title="Users"
        description="Manage your customer directory and account activity."
        action={<button className="btn" onClick={() => notify("User invitations are a local preview feature. Connect an API to send invites.")}><Plus size={15} />Invite user</button>}
      />
      <div className="toolbar">
        <div className="search-wrap">
          <Search size={15} />
          <input className="input-control" aria-label="Search users" placeholder="Search users..." value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} />
        </div>
        <select className="select-control" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} aria-label="Filter user status">
          <option>All status</option><option>Active</option><option>Inactive</option>
        </select>
        <button className="btn" onClick={() => { setQuery(""); setStatus("All status"); setPage(1); }}><Filter size={14} />Reset</button>
        <span className="muted" style={{ fontSize: 11, marginLeft: "auto" }}>{filtered.length} customers</span>
      </div>
      <section className="card">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>{sortButton("Customer", "name")}</th><th>Customer ID</th><th>Role</th>
                <th>{sortButton("Joined", "joined")}</th><th>{sortButton("Orders", "orders")}</th>
                <th>{sortButton("Total spent", "spent")}</th><th>Status</th><th><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((user) => (
                <tr key={user.id}>
                  <td><div className="person"><Avatar initials={user.initials} /><span><strong>{user.name}</strong><br /><small className="muted">{user.email}</small></span></div></td>
                  <td style={{ fontFamily: "var(--app-font-mono)", fontSize: 10 }}>{user.id}</td>
                  <td>{user.role}</td><td>{user.joined}</td><td>{user.orders}</td><td>{money(user.spent)}</td>
                  <td><Status>{user.status}</Status></td>
                  <td><button className="icon-btn" aria-label={`View ${user.name}`} onClick={() => navigate(`/users/${user.id}`)}><Eye size={15} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && <div style={{ padding: 40, textAlign: "center" }}><Users size={25} className="muted" /><p>No customers match your search.</p></div>}
        <div className="table-footer">
          <span>Showing {filtered.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} customers</span>
          <div className="pagination">
            <button aria-label="Previous page" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}><ChevronLeft size={14} /></button>
            {Array.from({ length: totalPages }, (_, index) => (
              <button key={index} className={page === index + 1 ? "current" : ""} aria-current={page === index + 1 ? "page" : undefined} onClick={() => setPage(index + 1)}>{index + 1}</button>
            ))}
            <button aria-label="Next page" disabled={page >= totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))}><ChevronRight size={14} /></button>
          </div>
        </div>
      </section>
    </>
  );
}

export function UserDetailPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const notify = useToast();
  const user = userId ? mockDashboardService.getUser(userId) : undefined;
  const [notes, setNotes] = useState("Frequent customer. Prefers email updates.");
  const userOrders = user ? mockDashboardService.listOrders().filter((order) => order.customer === user.name) : [];

  if (!user) return <MissingRecord message="That customer could not be found in the sample dataset." />;

  return (
    <>
      <div style={{ marginBottom: 20 }}><button className="btn btn-ghost" onClick={() => navigate("/users")}><ChevronLeft size={14} />Back to users</button></div>
      <PageHeading eyebrow={user.id} title={user.name} description={user.email} action={<Status>{user.status}</Status>} />
      <div className="detail-grid">
        <section className="card">
          <CardHeading title="Customer overview" subtitle="Account and purchase summary" />
          <div className="detail-list">
            {[
              ["Customer ID", user.id], ["Email", user.email], ["Role", user.role], ["Location", user.location],
              ["Member since", user.joined], ["Orders placed", String(user.orders)], ["Lifetime value", money(user.spent)],
            ].map(([label, value]) => <div className="detail-row" key={label}><span className="muted">{label}</span><strong>{value}</strong></div>)}
          </div>
        </section>
        <section className="card">
          <CardHeading title="Customer notes" subtitle="Local-only workspace notes" />
          <div className="detail-list">
            <label className="sr-only" htmlFor="customer-notes">Customer notes</label>
            <textarea id="customer-notes" className="input-control" value={notes} onChange={(event) => setNotes(event.target.value)} style={{ height: 110, padding: 10, resize: "vertical" }} />
            <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => notify("Note saved in this session.")}>Save note</button>
          </div>
        </section>
      </div>
      <section className="card" style={{ marginTop: 16 }}>
        <CardHeading title="Recent orders" subtitle="Orders associated with this customer" />
        {userOrders.length ? <OrdersTable items={userOrders} /> : <div style={{ padding: 24 }} className="muted">No recent orders in this sample.</div>}
      </section>
    </>
  );
}

function MissingRecord({ message }: { message: string }) {
  return <div role="status" className="card" style={{ padding: 24 }}>{message}</div>;
}

