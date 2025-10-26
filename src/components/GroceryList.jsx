import { useState } from "react";
import Item from "./Item";

export default function GroceryList({
  items,
  onDeleteItem,
  onCheckItem,
  onClearItems,
}) {
  const [sort, setSort] = useState("input");
  let sortedItems;
  switch (sort) {
    case "name":
      sortedItems = items.slice().sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "checked":
      sortedItems = items
        .slice()
        .sort((a, b) => Number(a.checked) - Number(b.checked));
      break;
    default:
      sortedItems = items;
      break;
  }

  return (
    <>
      <div className="list-container">
        <ul className="shopping-list">
          {sortedItems.map((item) => (
            <Item
              key={item.id}
              item={item}
              onDeleteItem={onDeleteItem}
              onCheckItem={onCheckItem}
            />
          ))}
        </ul>
      </div>

      <div className="actions">
        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="input">Urutkan berdasarkan urutan input</option>
          <option value="name">Urutkan berdasarkan nama barang</option>
          <option value="checked">Urutkan berdasarkan ceklis</option>
        </select>
        <button className="clear-button" onClick={onClearItems}>
          Bersihkan Daftar
        </button>
      </div>
    </>
  );
}
