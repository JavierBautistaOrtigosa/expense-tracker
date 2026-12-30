function EditModeButton({ isEditing, handleToggleEditMode }) {
  return (
    <>
      <button onClick={handleToggleEditMode}>
        {isEditing ? 'Exit Edit Mode' : 'Edit Mode'}
      </button>
    </>
  );
}

export { EditModeButton };
