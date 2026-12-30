import { toCents } from './money.js';

// receives: the expense object from the form
// returns: an object with one message per wrong field, or {} if all is fine

function getExpenseErrors(expense) {
  const foundErrors = {};

  if (expense.description.trim() === '') {
    // trim: spaces alone don't count as a description
    foundErrors.descriptionError = 'Enter a description.';
  }

  if (expense.date === '') {
    foundErrors.dateError = 'Enter a date.';
  }

  if (toCents(expense.amount) <= 0) {
    // toCents: check the same rounded value we save (0.001 would become 0)
    foundErrors.amountError = 'Enter an amount greater than 0.';
  }

  if (expense.categoryId === '') {
    foundErrors.categoryIdError = 'Choose a category.';
  }

  return foundErrors;
}

export { getExpenseErrors };
