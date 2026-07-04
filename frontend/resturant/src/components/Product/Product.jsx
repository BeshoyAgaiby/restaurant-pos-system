import React, { useContext, useEffect, useState } from "react";
import "./Product.css";
import { ApiContext } from "../../context/AppContext";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

export default function Product({setModalType,setSelectedProduct,setConfirmData}) {
  const { t } = useTranslation();
  const { getProducts , createOrder,products,deleteProduct } = useContext(ApiContext);
  const { addToCart } = useContext(CartContext);
 
  // async function addProductToOrder(productId) {
  //   let data = await createOrder(productId);
  //   console.log(data);
  // }
  async function removeProduct(productId) {
    await deleteProduct(productId);
    toast.success(t("product.deleteSuccess"));
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
 <div className="d-flex justify-content-around align-items-center mb-3 mt-2">
        <button
          className="btn btn-light btn-sm"
          onClick={() => setModalType("addProduct")}
        >
          <i className="fa-solid fa-plus"></i>
        </button>
        <h4 className="fw-bold mb-0">{t("product.title")}</h4>
      </div>{" "}
      <div className="row g-4 px-3">
        {products.map((product) => (
          <div className="col-lg-3 col-md-6" key={product._id}>
            <div className="card-main product-card p-3 h-100 ">
               <button
                 className="edit-product-btn"
                  onClick={() => {
                 setSelectedProduct(product);
                 setModalType("editProduct");
                 }}
      >
        <i className="fa-solid fa-pen"></i>
      </button>
               <button
                 className="delete-product-btn"
                   onClick={() => {
                  setConfirmData({
                  title: t("product.deleteTitle"),
                  message: t("product.deleteMessage") + ` "${product.name}"؟`,
                  onConfirm: async () => {
                  await removeProduct(product._id);
                  setModalType(null);
                },
    });

    setModalType("confirmDelete");
  }}
                 >
                 <i className="fa-solid fa-xmark"></i>
                 </button>

              <img
                src={product.imageCover}
                alt={product.name}
                className="product-img"
              />

              <div className="mt-3">
                <h6 className="fw-bold mb-2">{product.name}</h6>

                <div className="d-flex justify-content-between align-items-center">
                  <span className="price">{product.price} {t("product.currency")}</span>

                  <button onClick={() => addToCart(product)} className="btn btn-orange">+</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
