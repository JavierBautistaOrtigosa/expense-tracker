// receives: the expense object from the form
// returns: an object with on message per wrong field, or {} if all is fine

function getExpenseErrors(expense) {
  const foundErrors = {}; // Empty object meaning no errors yet...
  if (expense.description.trim() === '') {
    // It removes the spaces at both ends and asks if anything is left
    foundErrors.descriptionError = 'Enter a description.';
  }
  return foundErrors;
}

export { getExpenseErrors };
