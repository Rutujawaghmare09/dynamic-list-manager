function ListItem({ item, onDelete, onToggle }) {
  return (
    <div className="list-item">
      <div className="item-details">
        <p className="item-id">
          <strong>ID:</strong> {item.id}
        </p>

        <p className="item-text">
          <strong>Text:</strong> {item.text}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span
            className={
              item.completed
                ? "status status-completed"
                : "status status-incompleted"
            }
          >
            {item.completed ? "Completed" : "Incompleted"}
          </span>
        </p>
      </div>

      <div className="actions">
        <button onClick={() => onToggle(item.id)}>
          {item.completed ? "Mark Incomplete" : "Mark Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(item.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ListItem;