import { useState } from 'react';
import { CategoryManager } from './Components/CategoryManager.jsx';
import { ExpenseForm } from './Components/ExpenseForm.jsx';
import { ExpenseList } from './Components/ExpenseList.jsx';
import { ExpenseSummary } from './Components/ExpenseSummary.jsx';
import { MOCK_EXPENSES } from './data/mockExpenses.js';
import { DEFAULT_CATEGORIES } from './data/defaultCategories.js';
import { ecc } from './StyleClasses.js';

function ExpenseTracker() {
  // ---
  // #region - state
  // ---expense
  const [expense, setExpense] = useState({
    description: '',
    amount: '',
    categoryId: ''
  });

  // --- categories
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  const handleAddCategory = (name) => {
    setCategories((prev) => [...prev, { id: crypto.randomUUID(), name: name }]);
  };

  const handleDeleteCategory = (idToDelete) => {
    setCategories((prev) =>
      prev.filter((category) => category.id !== idToDelete)
    );
  };

  const handleRenameCategory = (idToRename, newName) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === idToRename ? { ...category, name: newName } : category
      )
    );
  };

  // --- expenses
  const [expenses, setExpenses] = useState(MOCK_EXPENSES);

  // --- selectedCategory
  const [selectedCategory, setSelectedCategory] = useState('All');

  // --- isEditing
  const [isEditing, setIsEditing] = useState(false);

  // --- editingExpense
  const [editingExpense, setEditingExpense] = useState(null); // Saber que expense se esta editando actualmente

  // #endregion

  // ---
  // #region - derived values

  // --- filteredExpenses
  const filteredExpenses =
    selectedCategory === 'All'
      ? expenses
      : expenses.filter((expense) => expense.categoryId === selectedCategory);
  // --- totalAmount
  const totalAmount = filteredExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );
  // --- isEditingExpense
  const isEditingExpense = editingExpense !== null;

  //   #endregion

  // #region - handlers

  // --- handleSubmit (form) - EVOLUCION

  function handleSubmit(e) {
    e.preventDefault();

    if (editingExpense) {
      setExpenses((prev) =>
        prev.map((currentExpense) =>
          currentExpense.id === editingExpense.id ? expense : currentExpense
        )
      );

      setEditingExpense(null);
    } else {
      setExpenses((prev) => [
        ...prev,
        {
          ...expense,
          id: Date.now()
        }
      ]);
    }

    setExpense({
      description: '',
      amount: '',
      categoryId: ''
    });
  }

  // --- handleDeleteExpense (delete expensebutton)

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  // --- handleModifyExpense (modify expense button)

  const handleModifyExpense = (expense) => {
    setExpense(expense);
    setEditingExpense(expense);
  };

  //   #endregion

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
      />
      <ExpenseList
        categories={categories}
        expenses={filteredExpenses}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        handleDeleteExpense={handleDeleteExpense}
        handleModifyExpense={handleModifyExpense}
      />
      <ExpenseSummary totalAmount={totalAmount} />
    </div>
  );
}

export { ExpenseTracker };
