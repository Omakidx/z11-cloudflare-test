/** Made-up orders. Guests can order without an account, so not every order has a customer. */
const orders = [
  { id: 1001, item: "Desk lamp", cents: 4900, customer: { name: "Ada" } },
  { id: 1002, item: "Notebook", cents: 1200, customer: { name: "Grace" } },
  { id: 1003, item: "Wall clock", cents: 3500, customer: { name: "Alan" } },
  { id: 1004, item: "Plant pot", cents: 1800, customer: null },
];

const summary = (order) => ({
  id: order.id,
  item: order.item,
  price: `$${(order.cents / 100).toFixed(2)}`,
  customer: order.customer?.name ?? "Guest",
});

const PAGE_SIZE = 2;

export function listOrders(page) {
  if (!page) return orders.map(summary);
  const start = (page - 1) * PAGE_SIZE;
  return orders.slice(start, start + PAGE_SIZE - 1).map(summary);
}

export function findOrder(id) {
  const order = orders.find((entry) => entry.id === id);
  return order && summary(order);
}
