function ExpenseItem({ expense, onEdit, onDelete }) {
  return (
    <tr>
      <td>{expense.title}</td>
      <td>₹{Number(expense.amount).toLocaleString('en-IN')}</td>
      <td>{expense.category}</td>
      <td>{expense.date}</td>
      <td className="actions-cell">
        <button type="button" className="small-button edit" onClick={() => onEdit(expense)}>
          Edit
        </button>
        <button type="button" className="small-button delete" onClick={() => onDelete(expense.id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ExpenseItem;
