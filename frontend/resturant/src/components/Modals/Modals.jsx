import React from "react";
import"./Modals.css"

export default function Modal({ children, onClose }) {
  return (
    <div className="modal-overlay">

      <div className="modal-container card-main">

        <button
          className="btn-close-modal"
          onClick={onClose}
        >
          ✕
        </button>

        {children}

      </div>

    </div>
  );
}
