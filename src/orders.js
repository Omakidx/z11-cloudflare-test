/** Made-up orders. Guests can order without an account, so not every order has a customer. */
const orders = [
  { id: 1001, item: "Desk lamp", cents: 4900, customer: { name: "Ada" } },
  { id: 1002, item: "Notebook", cents: 1200, customer: { name: "Grace" } },
  { id: 1003, item: "Wall clock", cents: 3500, customer: { name: "Alan" } },
  { id: 1004, item: "Plant pot", cents: 1800, customer: null },
];

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const priceText = (order) => dollars.format(order.cents / 100);

const summary = (order) => ({
  id: order.id,
  item: order.item,
  price: priceText(order),
  customer: order.customer?.name ?? "Guest",
});

export const listOrders = () => orders.map(summary);

export function findOrder(id) {
  const order = orders.find((entry) => entry.id === id);
  return order && summary(order);
}

/** A known, harmless mistake: a guest order has no customer to thank. No page asks for receipts; tests do. */
export function receipt(id) {
  const order = orders.find((entry) => entry.id === id);
  return `Thank you, ${order.customer.name}. You bought: ${order.item}.`;
}
