import { useFormik } from "formik";
import { useContext } from "react";
import * as Yup from "yup";
import { ApiContext } from "../context/AppContext";
import { useTranslation } from "react-i18next";

export default function AddCategoryForm({onClose,mode,category}) {
  const { t } = useTranslation();
  const { addCategory,getAllCategories,updateCategory } = useContext(ApiContext);

  async function handleRegister(values,{resetForm}) {
  try{
    if(mode==="add"){
    await addCategory(values);
    }else{
      await updateCategory(values,category._id);
    }
    getAllCategories();
    resetForm();
    onClose();  
    }catch(err){
      console.log(err); 
    }
  }

  const formik = useFormik({
    initialValues: {
      name: category?.name || "",
      image:category?.image || null,
    },
    enableReinitialize: true, //تملي الفورم عند التعديل

    validationSchema: Yup.object({
      name: Yup.string().min(3, { message: t("validation.nameMin") }).required({ message: t("validation categoryNameRequired") }),
      image: Yup.mixed().required({ message: t("validation.imageRequired") }),
    }),

    onSubmit: handleRegister,
  });

  return (
    <>
      <h3 className="text-center fw-bold mb-4">
        {mode === "edit" ? t("categoryForm.editTitle") : t("categoryForm.addTitle")}
      </h3>

      <form onSubmit={formik.handleSubmit}>
        {/* Name */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-semibold">
            {t("categoryForm.name")}
          </label>

          <input
            id="name"
            type="text"
            name="name"
            className="form-control py-2"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.name && formik.errors.name && (
            <div className="text-danger small mt-2">
              {formik.errors.name}
            </div>
          )}
        </div>

        {/* Image */}
        <div className="mb-4">
          <label htmlFor="image" className="form-label fw-semibold">
            {t("categoryForm.image")}
          </label>

          <input
            id="image"
            type="file"
            className="form-control py-2"
            onBlur={formik.handleBlur}
            onChange={(e) =>
              formik.setFieldValue("image", e.target.files[0])
            }
          />

          {formik.errors.image && (
            <div className="text-danger small mt-2">
              {formik.errors.image}
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="d-grid">
          <button
            type="submit"
            className="btn btn-orange py-2 fw-semibold w-100"
          >
            <i className="fa-solid fa-floppy-disk me-2"></i>
            {mode ==="edit"? t("categoryForm.update") : t("categoryForm.save")}
          </button>
        </div>
      </form>
    </>
  );
}