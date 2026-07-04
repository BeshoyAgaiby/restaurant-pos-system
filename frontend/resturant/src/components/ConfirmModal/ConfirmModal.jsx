import React from "react";
import { useTranslation } from "react-i18next";

export default function ConfirmModal({title,message,onConfirm,onClose,}) {
  const { t } = useTranslation();
  return (
    <>
      <div className="text-center">
        <i className="fa-solid fa-triangle-exclamation text-warning fs-1 mb-3"></i>

        <h4 className="fw-bold">{title}</h4>

        <p className="text-muted mt-3">
          {message}
        </p>

        <div className="d-flex justify-content-center gap-3 mt-4">
          <button
            className="btn btn-secondary"
            onClick={onClose}
          >
            {t("confirmModal.cancel")}
          </button>

          <button
            className="btn btn-danger"
            onClick={onConfirm}
          >
            {t("confirmModal.delete")}
          </button>
        </div>
      </div>
    </>
  );
}