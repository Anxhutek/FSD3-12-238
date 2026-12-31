import { useEffect, useRef } from "react";

// <dialog> of the browser handles Esc key, focus and the backdrop for us
const Dialog = ({ title, onClose, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault(); // let React remove the dialog
        onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-sm border-t-8 border-cloth bg-white p-6 text-ink"
    >
      <h2 id="dialog-title" className="text-2xl font-semibold">
        {title}
      </h2>
      {children}
    </dialog>
  );
};

export default Dialog;
