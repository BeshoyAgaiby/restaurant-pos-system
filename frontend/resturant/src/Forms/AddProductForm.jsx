import { useFormik } from "formik";
import { useContext, useEffect } from "react";
import * as Yup from "yup";
import { ApiContext } from "../context/AppContext";
import { useTranslation } from "react-i18next";

export default function AddProductForm({onClose,mode,product}) {
  const { t } = useTranslation();
  const { categories, getAllCategories, addProduct,updateProduct } =
    useContext(ApiContext);

  useEffect(() => {
    getAllCategories();
  }, []);

  async function handleSubmit(values,{resetForm}) {
    try{
    if(mode==="add"){
    await addProduct(values);
    }else{
      await updateProduct(values,product._id);
    }
    resetForm();
    onClose();
    }catch(err){
        console.log(err); 
    }
  }

  const formik = useFormik({
    initialValues: {
      name:product?.name || "",
      price: product?.price || "",
      categoryId: product?.categoryId || "",
      imageCover: product?.imageCover || null,
    },
    enableReinitialize: true,//تملي الفورم عند التعديل
    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, { message: t("validation.nameMin") })
        .required(t("validation.productNameRequired")),

      price: Yup.number()
        .min(1, { message: t("validation.invalidPrice") })
        .required(t("validation.priceRequired")),

      categoryId: Yup.string()
        .required(t("validation.chooseCategory")),

      imageCover: Yup.mixed()
        .required(t("validation.imageRequired")),
    }),

    onSubmit: handleSubmit,
  });

  return (
    <>
      <h3 className="text-center fw-bold mb-4">
        {mode === "add" ? t("productForm.addTitle") : t("productForm.editTitle")}
      </h3>

      <form onSubmit={formik.handleSubmit}>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            {t("productForm.name")}
          </label>

          <input
            type="text"
            name="name"
            className="form-control py-2"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.name && formik.errors.name && (
            <div className="text-danger small mt-1">
              {formik.errors.name}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            {t("productForm.price")}
          </label>

          <input
            type="number"
            name="price"
            className="form-control py-2"
            placeholder="0"
            value={formik.values.price}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.price && formik.errors.price && (
            <div className="text-danger small mt-1">
              {formik.errors.price}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            {t("productForm.category")}
          </label>

          <select
            name="categoryId"
            className="form-select py-2"
            value={formik.values.categoryId}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          >
            <option value="">
              {t("productForm.chooseCategory")}
            </option>

            {categories.map((category) => (
              <option
                key={category._id}
                value={category._id}
              >
                {category.name}
              </option>
            ))}
          </select>

          {formik.touched.categoryId &&
            formik.errors.categoryId && (
              <div className="text-danger small mt-1">
                {formik.errors.categoryId}
              </div>
            )}
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">
            {t("productForm.image")}
          </label>

          <input
            type="file"
            className="form-control py-2"
            accept="image/*"
            onChange={(e) =>
              formik.setFieldValue(
                "imageCover",
                e.target.files[0]
              )
            }
          />

          {formik.errors.imageCover && (
            <div className="text-danger small mt-1">
              {formik.errors.imageCover}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-orange w-100 py-2 fw-semibold"
        >
          <i className="fa-solid fa-floppy-disk me-2"></i>
          {mode ==='add'? t("productForm.save"): t("productForm.update")}
        </button>

      </form>
    </>
  );
}