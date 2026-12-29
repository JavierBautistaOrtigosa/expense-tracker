function toCents(amount) {
  const dollars = Number(amount);
  const cents = Math.round(dollars * 100);
  return cents;
}

// receives: a whole number of cents, 1999
// returns: a string to show on screen, '$19.99'
function formatCurrency(cents) {
  const dollars = cents / 100;
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD'
  }).format(dollars);
}

export { toCents, formatCurrency };
