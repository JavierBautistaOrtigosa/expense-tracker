function toCents(amount) {
  const dollars = Number(amount);
  const cents = Math.round(dollars * 100);
  return cents;
}

export { toCents };
