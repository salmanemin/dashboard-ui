import {
  activities,
  messages,
  orders,
  products,
  revenueData,
  salesData,
  trafficData,
  users,
  type MessageRecord,
  type OrderRecord,
  type ProductRecord,
  type UserRecord,
} from "@/data/mockData";

/**
 * Local, typed data boundary for this standalone template.
 *
 * Replace this module's implementations with API calls when integrating a
 * backend. Nothing in the current service persists remotely or implies that a
 * server is present.
 */
export const mockDashboardService = {
  getOverview() {
    return {
      activities: activities.map((activity) => ({ ...activity })),
      orders: this.listOrders(),
      revenue: this.getRevenueSeries(),
      sales: this.getSalesSeries(),
      traffic: this.getTrafficSources(),
    };
  },

  listUsers(): UserRecord[] {
    return users.map((user) => ({ ...user }));
  },

  getUser(userId: string): UserRecord | undefined {
    const user = users.find((record) => record.id === userId);
    return user ? { ...user } : undefined;
  },

  listOrders(): OrderRecord[] {
    return orders.map((order) => ({ ...order }));
  },

  getOrder(orderId: string): OrderRecord | undefined {
    const order = orders.find((record) => record.id === orderId);
    return order ? { ...order } : undefined;
  },

  listProducts(): ProductRecord[] {
    return products.map((product) => ({ ...product }));
  },

  listMessages(): MessageRecord[] {
    return messages.map((message) => ({ ...message }));
  },

  getRevenueSeries() {
    return revenueData.map((point) => ({ ...point }));
  },

  getSalesSeries() {
    return salesData.map((point) => ({ ...point }));
  },

  getTrafficSources() {
    return trafficData.map((source) => ({ ...source }));
  },
};
