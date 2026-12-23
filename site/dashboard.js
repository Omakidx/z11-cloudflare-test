const list = document.getElementById("orders");

document.getElementById("logout").addEventListener("click", async () => {
  await fetch("/api/logout", { method: "POST" });
  location.assign("/");
});

const response = await fetch("/api/orders");
if (!response.ok) {
  document.getElementById("message").textContent = "Your orders could not be loaded.";
  throw new Error("Orders could not be loaded");
}
const { orders } = await response.json();
list.replaceChildren(...orders.map(({ id, item, price, customer }) => {
  const row = document.createElement("li");
  row.textContent = `#${id} ${item}, ${price}, ${customer}`;
  return row;
}));
