import { useState } from 'react';
import { CategoryManager } from './Components/CategoryManager.jsx';
import { ExpenseForm } from './Components/ExpenseForm.jsx';
import { ExpenseList } from './Components/ExpenseList.jsx';
import { ExpenseSummary } from './Components/ExpenseSummary.jsx';
import { MOCK_EXPENSES } from './data/mockExpenses.js';
import { DEFAULT_CATEGORIES } from './data/defaultCategories.js';
import { toCents } from './utils/money.js';
import { getExpenseErrors } from './utils/validation.js';
import { ecc } from './StyleClasses.js';
function ExpenseTracker() {
  // ---
  // STATE

  // form fields for the expense being added or edited
  const [expense, setExpense] = useState({
    description: '',
    amount: '',
    categoryId: '',
    date: ''
  });
  const [expenses, setExpenses] = useState(MOCK_EXPENSES);

  // expense being edited, or null when adding
  const [editingExpense, setEditingExpense] = useState(null);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  // one message per wrong field in the form
  const [errors, setErrors] = useState({});

  // 'All' = no filter, '' = Uncategorised, otherwise a category id
  const [selectedCategory, setSelectedCategory] = useState('All');

  // table edit mode: shows Modify/Delete buttons
  const [isEditing, setIsEditing] = useState(false);

  // ---
  // HANDLERS - CATEGORIES
  // deleting a category moves its expenses to Uncategorised
  const handleAddCategory = (name) => {
    setCategories((prev) => [...prev, { id: crypto.randomUUID(), name: name }]);
  };

  const handleDeleteCategory = (idToDelete) => {
    setCategories((prev) =>
      prev.filter((category) => category.id !== idToDelete)
    );
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.categoryId === idToDelete
          ? { ...expense, categoryId: '' }
          : expense
      )
    );
    if (selectedCategory === idToDelete) {
      setSelectedCategory('All');
    }
  };

  const handleRenameCategory = (idToRename, newName) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === idToRename ? { ...category, name: newName } : category
      )
    );
  };

  // ---
  // HANDLERS - EXPENSES
  // handleSubmit adds or updates, depending on editingExpense

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = getExpenseErrors(expense);

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const expenseToSave = {
      description: expense.description,
      amountCents: toCents(expense.amount),
      categoryId: expense.categoryId,
      date: expense.date
    };

    if (editingExpense) {
      setExpenses((prev) =>
        prev.map((currentExpense) =>
          currentExpense.id === editingExpense.id
            ? { ...expenseToSave, id: currentExpense.id }
            : currentExpense
        )
      );

      setEditingExpense(null);
    } else {
      setExpenses((prev) => [
        ...prev,
        {
          ...expenseToSave,
          id: Date.now()
        }
      ]);
    }

    setExpense({
      description: '',
      amount: '',
      categoryId: '',
      date: ''
    });
  }

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));

    if (editingExpense?.id === id) {
      handleCancelEdit();
    }
  };

  const handleModifyExpense = (expense) => {
    const expenseToModify = {
      ...expense,
      amount: (expense.amountCents / 100).toFixed(2)
    };
    setExpense(expenseToModify);
    setEditingExpense(expense);
    setErrors({});
  };

  // ---
  // HANDLERS - EDIT MODE
  const handleCancelEdit = () => {
    setExpense({
      description: '',
      amount: '',
      categoryId: '',
      date: ''
    });
    setEditingExpense(null);
    setErrors({});
  };

  const handleToggleEditMode = () => {
    setIsEditing((prev) => !prev);
    if (editingExpense) {
      handleCancelEdit();
    }
  };

  // ---
  // DERIVED VALUES (calculated on every render, not stored in state)

  const filteredExpenses =
    selectedCategory === 'All'
      ? expenses
      : expenses.filter((expense) => expense.categoryId === selectedCategory);

  const sortedExpenses = [...filteredExpenses].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const totalAmount = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amountCents,
    0
  );

  const isEditingExpense = editingExpense !== null;

  return (
    <div className={ecc.et}>
      <h2>Expense Tracker</h2>
      <CategoryManager
        handleAddCategory={handleAddCategory}
        handleDeleteCategory={handleDeleteCategory}
        handleRenameCategory={handleRenameCategory}
        categories={categories}
      />
      <ExpenseForm
        isEditingExpense={isEditingExpense}
        categories={categories}
        expense={expense}
        setExpense={setExpense}
        handleSubmit={handleSubmit}
        errors={errors}
        handleCancelEdit={handleCancelEdit}
      />
      <ExpenseList
        categories={categories}
        expenses={sortedExpenses}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        handleDeleteExpense={handleDeleteExpense}
        handleModifyExpense={handleModifyExpense}
        handleToggleEditMode={handleToggleEditMode}
      />
      <ExpenseSummary totalAmount={totalAmount} />
    </div>
  );
}

export { ExpenseTracker };
