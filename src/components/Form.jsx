import { useState } from "react";

export default function Form({ onAddItem }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name) return;

    const newItem = {
      id: Date.now(),
      name,
      quantity,
      checked: false,
    };
    onAddItem(newItem);
    setName("");
    setQuantity(1);
  }

  const quantityTotal = [...Array(10)].map((_, i) => (
    <option value={i + 1} key={i + 1}>
      {i + 1}
    </option>
  ));
  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>Hari ini belanja apa kita?</h3>
      <div className="form-inputs">
        <select
          className="quantity-select"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        >
          {quantityTotal}
        </select>
        <input
          type="text"
          placeholder="nama barang..."
          className="item-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <button className="add-button">Tambah</button>
    </form>
  );
}
