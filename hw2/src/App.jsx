import Greeting from "./components/Greeting";
import ShoppingList from "./components/ShoppingList";
import OrderStatus from "./components/OrderStatus";

function App() {
  const products = ["Apple", "Bread", "Milk", "Coffee"];
  const orders = [
    { orderId: 101, status: "processed" },
    { orderId: 102, status: "shipped" },
    { orderId: 103, status: "delivered" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Homework 2</h1>

      <Greeting name="Ross" />

      <hr />

      <ShoppingList items={products} />
      <ShoppingList items={[]} />

      <hr />

      <h2>Order Statuses</h2>
      {orders.map((order) => (
        <OrderStatus
          key={order.orderId}
          orderId={order.orderId}
          status={order.status}
        />
      ))}
    </div>
  );
}

export default App;
