import { ecc } from '../StyleClasses.js';
import { formatCurrency } from '../utils/money.js';

function ExpenseSummary({ totalAmount }) {
  return (
    <section className={ecc.c}>
      <h3 className={ecc.t}>Total</h3>
      <p className={ecc.d}>{formatCurrency(totalAmount)}</p>
    </section>
  );
}

export { ExpenseSummary };
