import { ecc } from '../StyleClasses.js';

function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <section className={ecc.c}>
      <label htmlFor='category-filter'>Filter by category</label>
      <select
        id='category-filter'
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value='All'>All</option>
        <option value=''>Uncategorised</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
    </section>
  );
}

export { CategoryFilter };
