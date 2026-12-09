import { useState } from 'react';
import { ecc } from '../StyleClasses.js';

function CategoryManager({
  handleAddCategory,
  handleDeleteCategory,
  categories
}) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    // 1. Clean spaces
    const name = text.trim();

    // 2. Empty
    if (name === '') {
      setError('Enter a category name.');
      return;
    }

    // 3. No more than 30 char

    if (name.length > 30) {
      setError('Name exceeds 30 characters.');
      return;
    }

    // 4. Duplicates Uppercase
    const exists = categories.some(
      (category) => category.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      setError('Category name already exists.');
      return;
    }

    handleAddCategory(name);
    setText('');
    setError('');
  };
  return (
    <section className={ecc.c} aria-labelledby='categories-heading'>
      <h3 className={ecc.t} id='categories-heading'>
        Categories
      </h3>
      <form onSubmit={handleSubmit}>
        <label htmlFor='new-category-name'>Category name</label>
        <input
          id='new-category-name'
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={30}
          placeholder='e.g. Pets'
          aria-invalid={error !== ''}
          aria-describedby={error ? 'new-category-error' : undefined}
        />
        {error && (
          <p role='alert' id='new-category-error'>
            {error}
          </p>
        )}
        <button className={ecc.b} type='submit'>
          Add category
        </button>
      </form>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            {category.name}{' '}
            <button
              type='button'
              onClick={() => handleDeleteCategory(category.id)}
              aria-label={`Delete ${category.name}`}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export { CategoryManager };
