export default function Item({ item, onDeleteItem, onCheckItem }) {
  return (
    <li key={item.id} className="item">
      <label className="item-label">
        <input
          type="checkbox"
          checked={item.checked}
          onChange={() => onCheckItem(item.id)}
        />
        <span
          style={{
            textDecoration: item.checked ? "line-through" : "none",
          }}
          className="item-name"
        >
          {item.quantity} {item.name}
        </span>
      </label>
      <button className="delete-button" onClick={() => onDeleteItem(item.id)}>
        &times;
      </button>
    </li>
  );
}
