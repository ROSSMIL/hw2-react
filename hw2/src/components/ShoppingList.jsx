function ShoppingList({ items }) {
  if (items.length === 0) {
    return <p>Shopping list is empty</p>;
  }

  return (
    <div className="task-box">
      <h2>Shopping List</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ShoppingList;
