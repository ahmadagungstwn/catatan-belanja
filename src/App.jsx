import { useState } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import GroceryList from "./components/GroceryList";
import Footer from "./components/Footer";
import groceryItems from "./data/Data";

export default function App() {
  const [items, setItems] = useState(groceryItems);

  function handleAddItem(item) {
    setItems([...items, item]);
  }
  function handleDeleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }
  function handleCheckItem(id) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  }
  function handleClearItems() {
    setItems([]);
  }

  return (
    <div className="app">
      <Header />
      <main>
        <Form onAddItem={handleAddItem} />
        <GroceryList
          items={items}
          onDeleteItem={handleDeleteItem}
          onCheckItem={handleCheckItem}
          onClearItems={handleClearItems}
        />
      </main>
      <Footer items={items} />
    </div>
  );
}
