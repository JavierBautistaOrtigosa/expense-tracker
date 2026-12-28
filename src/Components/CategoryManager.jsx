import { useState } from 'react';
import { ecc } from '../StyleClasses.js';

// ---
// VALIDATION
// returns an error message, or '' if the name is valid
// idToIgnore: when renaming, the category itself is not a duplicate
function getNameError(name, categories, idToIgnore) {
  if (name === '') {
    return 'Enter a category name.';
  }
  if (name.length > 30) {
    return 'Name exceeds 30 characters.';
  }
  const exists = categories.some(
    (category) =>
      category.id !== idToIgnore &&
      category.name.toLowerCase() === name.toLowerCase()
  );
  if (exists) {
    return 'Category name already exists.';
  }
  return '';
}

function CategoryManager({
  handleAddCategory,
  handleDeleteCategory,
  handleRenameCategory,
  categories
}) {
  // ---
  // STATE - ADD CATEGORY
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  // ---
  // STATE - RENAME CATEGORY
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [editName, setEditName] = useState('');
  const [renameError, setRenameError] = useState('');

  // ---
  // HANDLER - ADD CATEGORY
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = text.trim();

    const nameError = getNameError(name, categories, null);
    if (nameError) {
      setError(nameError);
      return;
    }

    handleAddCategory(name);
    setText('');
    setError('');
  };

  // ---
  // HELPERS - RENAME MODE
  const startRename = (category) => {
    setEditingCategoryId(category.id);
    setEditName(category.name);
    setRenameError('');
  };

  const cancelRename = () => {
    setEditingCategoryId(null);
    setEditName('');
    setRenameError('');
  };

  // ---
  // HANDLER - RENAME CATEGORY
  const handleRenameSubmit = (e) => {
    e.preventDefault();
    const name = editName.trim();

    const nameError = getNameError(name, categories, editingCategoryId);
    if (nameError) {
      setRenameError(nameError);
      return;
    }

    handleRenameCategory(editingCategoryId, name);
    cancelRename(); // EXIT EDIT MODE AND CLEAN UP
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

      <ul className={ecc.l}>
        {categories.map((category) => (
          <li key={category.id}>
            {editingCategoryId === category.id ? (
              <form onSubmit={handleRenameSubmit}>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  maxLength={30}
                  autoFocus
                  aria-label={`New name for ${category.name}`}
                  aria-invalid={renameError !== ''}
                  aria-describedby={renameError ? 'rename-error' : undefined}
                />
                <button type='submit'>Save</button>
                <button type='button' onClick={cancelRename}>
                  Cancel
                </button>
                {renameError && (
                  <p role='alert' id='rename-error'>
                    {renameError}
                  </p>
                )}
              </form>
            ) : (
              <>
                {category.name}
                <button
                  type='button'
                  onClick={() => startRename(category)}
                  aria-label={`Rename ${category.name}`}
                >
                  Rename
                </button>
                <button
                  type='button'
                  onClick={() => handleDeleteCategory(category.id)}
                  aria-label={`Delete ${category.name}`}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export { CategoryManager };
