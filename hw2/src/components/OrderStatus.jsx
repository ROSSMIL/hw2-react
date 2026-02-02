function OrderStatus({ orderId, status }) {
  return (
    <div className="task-box">
      <p>
        Order #{orderId}: {status}
      </p>
    </div>
  );
}

export default OrderStatus;
