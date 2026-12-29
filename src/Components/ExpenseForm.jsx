import { ecc } from '../StyleClasses.js';

function ExpenseForm({
  categories,
  expense,
  setExpense,
  handleSubmit,
  isEditingExpense,
  errors
}) {
  return (
    <form className={ecc.c} onSubmit={handleSubmit}>
      <h3 className={ecc.t}>
        {isEditingExpense ? 'Edit expense' : 'Add expense'}
      </h3>
      <label htmlFor='expense-date'>Date</label>
      <input
        id='expense-date'
        type='date'
        value={expense.date}
        onChange={(e) =>
          setExpense((prev) => ({ ...prev, date: e.target.value }))
        }
      />

      <label htmlFor='expense-description'>Description</label>
      <input
        id='expense-description'
        type='text'
        value={expense.description}
        onChange={(e) =>
          setExpense((prev) => ({ ...prev, description: e.target.value }))
        }

        aria-invalid={errors.descriptionError !== undefined}
        aria-describedby={
          errors.descriptionError ? 'expense-description-error' : undefined
        }
      />
      {errors.descriptionError && (
        <p role='alert' id='expense-description-error'>
          {errors.descriptionError}
        </p>
      )}

      <label htmlFor='expense-amount'>Amount</label>
      <input
        id='expense-amount'
        type='number'
        step='0.01'
        min='0.01'
        placeholder='0.00'
        value={expense.amount}
        onChange={(e) =>
          setExpense((prev) => ({ ...prev, amount: e.target.value }))
        }
      />
      <label htmlFor='expense-category'>Category</label>
      <select
        id='expense-category'
        value={expense.categoryId}
        onChange={(e) => {
          setExpense((prev) => ({ ...prev, categoryId: e.target.value }));
        }}
      >
        <option value=''>Select category</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      <button className={ecc.b} type='submit'>
        Save
      </button>
    </form>
  );
}

export { ExpenseForm };
