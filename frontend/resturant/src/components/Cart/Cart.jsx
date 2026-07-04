import React, { useContext } from "react";
import "./Cart.css";
import { CartContext } from "../../context/CartContext";
import { ApiContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

export default function Cart() {
  const { t } = useTranslation();
  const { cart, totalPrice,removeFromCart,clearCart,increaseQuantity,decreaseQuantity } = useContext(CartContext);
  const {createOrder}=useContext(ApiContext);
  //console.log(cart);
  async function handleOrder() {
  const items = cart.map((item) => ({
    productId: item._id,
    quantity: item.quantity,
  }));
  //console.log(items);
  
  const response = await createOrder(items);
  //console.log(response);
  
  if (response) {
    toast.success(t("cart.orderSuccess"));
    clearCart();
  }
}
  return (
    <>
      <div className="cart mt-4">
        <div className="head-cart d-flex justify-content-between mt-2">
          <button onClick={clearCart} className="btn btn-outline-danger">
            {" "}
            <i className="fa-regular text-main fa-trash-can"></i> {t("cart.clear")}
          </button>
          <h5 className="fw-bold">{t("cart.currentOrder")}</h5>
        </div>
        <div className="body-cart mt-3">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div className="cart-item mb-3" key={item._id}>
                <div className="row align-items-center">
                  <div className="col-2 text-end">
                    <button onClick={()=>{removeFromCart(item._id)}} className="btn p-0">
                      <i className="fa-regular fa-trash-can text-danger"></i>
                    </button>
                  </div>

                  <div className="col-3">
                    <div className="d-flex align-items-center justify-content-center quantity-box">
                      <button onClick={()=>{decreaseQuantity(item._id)}} className="btn btn-sm btn-light">-</button>

                      <span className="mx-2 fw-bold">{item.quantity}</span>

                      <button onClick={()=>{increaseQuantity(item._id)}} className="btn btn-sm btn-light">+</button>
                    </div>
                  </div>
                  <div className="col-5 d-flex flex-column justify-content-center ps-0">
                    <h6 className="mb-1">{item.name}</h6>
                    <span className="price">{item.price} {t("cart.currency")}</span>
                  </div>
                  <div className="col-2 pe-1">
                    <img
                      src={item.imageCover}
                      alt={item.name}
                      className="cart-item-image"
                    />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted">{t("cart.empty")}</p>
          )}
          <div className="cart-footer mt-4">
            <div className="total-box d-flex justify-content-between align-items-center">
              <h4 className="price mb-0">{totalPrice} {t("cart.currency")}</h4>
              <span className="fw-semibold">{t("cart.total")}</span>

            </div>

            <button onClick={handleOrder} className="btn btn-orange w-100 mt-4 py-3 fw-semibold">
              <i className="fa-solid fa-print me-2"></i>
              {t("cart.printInvoice")}
            </button>
          </div>

          <button onClick={handleOrder}  className="btn btn-orange w-100 py-3 mt-3">
            {t("cart.placeOrder")}
          </button>


        </div>
      </div>
    </>
  );
}
