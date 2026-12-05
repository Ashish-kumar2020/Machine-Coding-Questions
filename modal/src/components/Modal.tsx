import { createPortal } from "react-dom";

type MODAL_PROP = {
  isModalOpen: boolean;
  onClose: () => void;

};

const Modal = ({ isModalOpen, onClose }: MODAL_PROP) => {
  console.log(isModalOpen);
  const modalRoot = document.getElementById("modal");
  if (!modalRoot) return null;
  if (!isModalOpen) return;
  return createPortal(
    <div className="modal" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-body">
          <p>Sample Modal</p>
        </div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    modalRoot,
  );
};

export default Modal;
