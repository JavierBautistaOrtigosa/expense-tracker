import { useState } from 'react';
import { ecc } from '../StyleClasses.js';

// CORREGIDO 1: faltaba esta función. Va FUERA del componente, arriba.
// Returns the error message, or '' if the name is valid.
// idToIgnore: when renaming, the category itself does not count as a duplicate.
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
  // Add category
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  // Rename category
  const [editingCategoryId, setEditingCategoryId] = useState(null); // null because is not in edit mode
  const [editName, setEditName] = useState('');
  const [renameError, setRenameError] = useState('');

  // e: filled by React when the add form is submitted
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
  }; // CORREGIDO 2: aquí se cierra handleSubmit. Antes no se cerraba y todo lo de abajo quedaba dentro.

  // category: the category from the <li> where Rename was clicked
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

  // e: filled by React when the row form is submitted (Save or Enter)
  // CORREGIDO 3: faltaba el parámetro e
  const handleRenameSubmit = (e) => {
    e.preventDefault();
    const name = editName.trim();

    const nameError = getNameError(name, categories, editingCategoryId);
    if (nameError) {
      setRenameError(nameError);
      return; // CORREGIDO 4: el return va DENTRO del if (guard clause)
    }

    // CORREGIDO 5: estas dos líneas estaban fuera de la función
    handleRenameCategory(editingCategoryId, name);
    cancelRename(); // exit edit mode and clean up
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
} // CORREGIDO 6: sobraba un "};" aquí (era el cierre de handleSubmit, que estaba mal colocado)

export { CategoryManager };
