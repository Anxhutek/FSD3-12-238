import { useState } from "react";
import Dialog from "./Dialog.jsx";

const DeleteDialog = ({ student, onDelete, onClose }) => {
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(student);
    } catch (err) {
      setMessage(err.message);
      setDeleting(false);
    }
  };

  return (
    <Dialog title={`Delete ${student.name}?`} onClose={onClose}>
      <p className="mt-2 text-lg">
        Roll number {student.rollNo} will be removed from the register. You cannot undo this.
      </p>
      {message && (
        <p role="alert" className="mt-3 text-cloth">
          {message}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={onClose} className="btn border border-ink">
          Cancel
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="btn bg-cloth text-white"
        >
          {deleting ? "Deleting..." : "Delete student"}
        </button>
      </div>
    </Dialog>
  );
};

export default DeleteDialog;
