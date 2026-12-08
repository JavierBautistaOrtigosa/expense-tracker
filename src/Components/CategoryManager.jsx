import { useState } from 'react';
import { ecc } from '../StyleClasses.js';

function CategoryManager({ handleAddCategory, categories }) {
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
      setError('Name exceeds 30 characters');
      return;
    }

    // 4. Duplicates Uppercase
    const exists = categories.some(
      (category) => category.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      setError('Category name already exists');
      return;
    }

    handleAddCategory(name);
    setText('');
    setError('');
  };
  return (
    <section aria-labelledby='categories-heading'>
      <form className={ecc.c} onSubmit={handleSubmit}>
        <h3 className={ecc.t} id='categories-heading'>
          Categories
        </h3>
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
    </section>
  );
}

export { CategoryManager };
