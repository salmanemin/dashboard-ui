import { lazy, Suspense } from "react";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";

const OverviewPage = lazy(() =>
  import("@/pages/OverviewPage").then((page) => ({
    default: page.OverviewPage,
  })),
);
const AnalyticsPage = lazy(() =>
  import("@/pages/AnalyticsPage").then((page) => ({
    default: page.AnalyticsPage,
  })),
);
const UsersPage = lazy(() =>
  import("@/pages/UsersPage").then((page) => ({ default: page.UsersPage })),
);
const UserDetailPage = lazy(() =>
  import("@/pages/UsersPage").then((page) => ({
    default: page.UserDetailPage,
  })),
);
const ProductsPage = lazy(() =>
  import("@/pages/ProductsPage").then((page) => ({
    default: page.ProductsPage,
  })),
);
const OrdersPage = lazy(() =>
  import("@/pages/OrdersPage").then((page) => ({ default: page.OrdersPage })),
);
const OrderDetailPage = lazy(() =>
  import("@/pages/OrdersPage").then((page) => ({
    default: page.OrderDetailPage,
  })),
);
const MessagesPage = lazy(() =>
  import("@/pages/MessagesPage").then((page) => ({
    default: page.MessagesPage,
  })),
);
const ReportsPage = lazy(() =>
  import("@/pages/ReportsPage").then((page) => ({
    default: page.ReportsPage,
  })),
);
const SettingsPage = lazy(() =>
  import("@/pages/SettingsPage").then((page) => ({
    default: page.SettingsPage,
  })),
);
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((page) => ({
    default: page.NotFoundPage,
  })),
);

function DashboardRouteLayout() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <div role="status" aria-live="polite" style={{ padding: 24 }}>
            Loading page…
          </div>
        }
      >
        <Outlet />
      </Suspense>
    </AppShell>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<DashboardRouteLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="users/:userId" element={<UserDetailPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="orders/:orderId" element={<OrderDetailPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
