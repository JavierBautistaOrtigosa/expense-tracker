import { ecc } from '../StyleClasses.js';
import { formatCurrency } from '../utils/money.js';

function ExpenseItem({
  expense,
  isEditing,
  handleDeleteExpense,
  handleModifyExpense,
  categoryName
}) {
  return (
    <tr className={ecc.i}>
      <td>{expense.date}</td>
      <td>{expense.description}</td>
      <td>{formatCurrency(expense.amountCents)}</td>
      <td>{categoryName}</td>
      {isEditing && (
        <td>
          <div className={ecc.a}>
            <button onClick={() => handleModifyExpense(expense)}>Modify</button>
            <button onClick={() => handleDeleteExpense(expense.id)}>
              Delete
            </button>
          </div>
        </td>
      )}
    </tr>
  );
}

export { ExpenseItem };
