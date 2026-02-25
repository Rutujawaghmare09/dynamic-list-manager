import { useState } from "react";
import AddItemForm from "./AddItemForm";
import ListItem from "./ListItem";
import "../styles/list.css";

function ListManager() {
  const [items, setItems] = useState([]);

  const handleAddItem = (text) => {
    const newItem = {
      id: crypto.randomUUID(),
      text: text,
      completed: false,
    };

    setItems((prevItems) => [...prevItems, newItem]);
  };

  const handleDelete = (id) => {
    setItems((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );
  };

  const handleToggle = (id) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  return (
    <div>
      <AddItemForm onAdd={handleAddItem} items={items} />

      <div className="list-container">
        {items.length === 0 && (
          <p className="empty-message">No items added yet.</p>
        )}

        {items.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  );
}

export default ListManager;