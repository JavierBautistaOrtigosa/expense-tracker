import { CategoryFilter } from './CategoryFilter.jsx';
import { EditModeButton } from './EditModeButton.jsx';
import { ecc } from '../StyleClasses.js';

function ExpenseToolbar({
  categories,
  selectedCategory,
  setSelectedCategory,
  isEditing,
  setIsEditing,
  handleToggleEditMode
}) {
  return (
    <div className={ecc.tb}>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <EditModeButton
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        handleToggleEditMode={handleToggleEditMode}
      />
    </div>
  );
}

export { ExpenseToolbar };
