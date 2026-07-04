import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import "./Category.css";
import { ApiContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

export default function Category({ setModalType , setSelectedCategory,setConfirmData }) {
  const { getProducts,getAllCategories,categories,activeCategory,setActiveCategory,deleteCategory } = useContext(ApiContext);
  const {t}=useTranslation()
  async function handleCategory(categoryId) {
    setActiveCategory(categoryId);
    await getProducts(categoryId ?? "");
    // هنا بعدين هنجيب المنتجات
    // getProducts(categoryId);
  }
  async function removeCategory(categoryId) {
    await deleteCategory(categoryId)
  }

  useEffect(() => {
    getAllCategories();
  }, []);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3 mt-2">
        <button
          className="btn btn-light btn-sm"
          onClick={() => setModalType("addCategory")}
        >
          <i className="fa-solid fa-plus"></i>
        </button>
        <h4 className="fw-bold mb-0">{t("category.title")}</h4>
      </div>{" "}
      <div
        className={`category-card card-main mb-3 ${
          activeCategory === null ? "active" : ""
        }`}
        onClick={() => handleCategory(null)}
      >
        <i className="fa-solid fa-layer-group category-icon"></i>

        <span className="category-name">{t("category.allProducts")}</span>
      </div>
      {categories.map((category) => (
        <div
          key={category._id}
          className={`category-card card-main mb-3 ${
            activeCategory === category._id ? "active" : ""
          }`}
          onClick={() => handleCategory(category._id)}
        >
          <button
           className="delete-category-btn"
           onClick={(e) => {
           e.stopPropagation();
           setConfirmData({
             title: t("category.deleteTitle"),
             message: t("category.deleteMessage") + ` "${category.name}"؟`,
             onConfirm: async () => {
               await removeCategory(category._id);
               setModalType(null);
             }
           });
           setModalType("confirmDelete");
          }}
          >
          <i className="fa-solid fa-xmark"></i>
          </button>
          <img
            src={category.image}
            alt={category.name}
            className="category-img"
          />

          <span className="category-name">{category.name}</span>
        </div>
      ))}
    </>
  );
}
