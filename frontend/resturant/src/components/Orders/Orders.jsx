import React, { useContext, useEffect, useState } from "react";
import "./Orders.css";
import { ApiContext } from "../../context/AppContext";
import { useTranslation } from "react-i18next";
export default function Orders({ setSelectedOrder, setModalType }) {
  const { t } = useTranslation();
  const [orders, setOrders] = useState([]);
  const { getAllOrders } = useContext(ApiContext);

  async function getOrders() {
    const data = await getAllOrders();
    setOrders(data);
    //console.log(data);
  }
  useEffect(() => {
    getOrders();
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-4">{t("orders.title")}</h3>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>{t("orders.invoiceNumber")}</th>
              <th>{t("orders.total")}</th>
              <th>{t("orders.productsCount")}</th>
              <th>{t("orders.date")}</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr key={order._id}>
                <td>{index + 1}</td>

                <td>{order.orderNumber}</td>

                <td>{order.totalPrice} EGP</td>

                <td>{order.items.length}</td>

                <td>{new Date(order.updatedAt).toLocaleDateString()}</td>

                <td>
                  <button
                    className="btn btn-sm btn-orange"
                    onClick={() => {
                      setSelectedOrder(order);
                      setModalType("orderDetails");
                    }}
                  >
                     {t("orders.view")}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
