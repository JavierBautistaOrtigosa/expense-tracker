// import { ecc } from '../StyleClasses.js';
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
// // import { ecc } from '../StyleClasses.js';
// function EditModeButton({ isEditing, setIsEditing }) {
//   return (
//     <>
//       <button onClick={() => setIsEditing((prev) => !prev)}>
//         {isEditing ? 'Exit Edit Mode' : 'Edit Mode'}
//       </button>
//     </>
//   );
// }

// export { EditModeButton };
