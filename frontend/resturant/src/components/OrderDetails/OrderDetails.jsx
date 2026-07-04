import React from "react";
import { useTranslation } from "react-i18next";

export default function OrderDetails({ order }) {
  const { t } = useTranslation();
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3 mt-4">
        <h4 className="fw-bold">
         #فاتورة رقم {order.orderNumber}
        </h4>

      </div>

      <hr />

      {order.items.map((item) => (
        <div
          key={item._id}
          className="d-flex justify-content-between align-items-center py-2 border-bottom"
        >
          <div>
            <h6 className="mb-1">{item.name}</h6>
            <small className="text-muted">
                     {t("orderDetails.quantity")}: {item.quantity}
            </small>
          </div>

          <span className="fw-bold">
            {item.quantity} × {item.price} {t("orderDetails.currency")}
          </span>
        </div>
      ))}

      <div className="d-flex justify-content-between mt-4">
        <h5 className="fw-bold">{t("orderDetails.total")}</h5>

        <h5 className="text-success fw-bold">
          {order.totalPrice} {t("orderDetails.currency")}
        </h5>
      </div>
    </>
  );
}