import { ecc } from '../StyleClasses.js';
import { ExpenseItem } from './ExpenseItem.jsx';
import { ExpenseToolbar } from './ExpenseToolbar.jsx';

function ExpenseList({
  categories,
  expenses,
  selectedCategory,
  setSelectedCategory,
  isEditing,
  handleDeleteExpense,
  handleModifyExpense,
  handleToggleEditMode
}) {
  return (
    <section className={ecc.c}>
      <ExpenseToolbar
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        isEditing={isEditing}
        handleToggleEditMode={handleToggleEditMode}
      />
      {expenses.length === 0 ? (
        <p>No expenses to show.</p>
      ) : (
        <div className={ecc.tc}>
          <table className={ecc.l} data-editing={isEditing}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Category</th>
                {isEditing && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => {
                const category = categories.find(
                  (category) => category.id === expense.categoryId
                );
                const categoryName = category?.name ?? 'Uncategorised';
                return (
                  <ExpenseItem
                    key={expense.id}
                    categoryName={categoryName}
                    expense={expense}
                    isEditing={isEditing}
                    handleDeleteExpense={handleDeleteExpense}
                    handleModifyExpense={handleModifyExpense}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export { ExpenseList };
