import React from "react";
import "./Navbar.css";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  return (
    <nav className="navbar navbar-expand-lg bg-dark border-secondary px-4 py-3">
      <div className="container-fluid">
        <div className="d-flex align-items-center">

          <div
            className="bg-warning text-dark rounded-3 d-flex justify-content-center align-items-center me-3"
            style={{ width: "50px", height: "40px" }}
          >
            <i className="fa-solid fa-utensils fs-4"></i>
          </div>

          <div>
            <h4 className="text-light fw-bold mb-0">
              {t("navbar.title")}
            </h4>

            <small className="text-secondary">
              {t("navbar.subtitle")}
            </small>
          </div>

        </div>

        {/* Search */}
        <div className="w-50 mx-5 position-relative">

          <i className="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary"></i>

          <input
            type="search"
            className="form-control bg-secondary-subtle border-0 ps-5 py-2"
            placeholder={t("navbar.search")}
          />

        </div>
        <div className="d-flex align-items-center">
          {/* Language */}
          <button
            className={`btn me-2 ${
              i18n.language === "ar"
                ? "btn-warning"
                : "btn-outline-light"
            }`}
            onClick={() =>{ i18n.changeLanguage("ar")
              localStorage.setItem("language", "ar");
            }}
          >
            عربي
          </button>

          <button
            className={`btn me-3 ${
              i18n.language === "en"
                ? "btn-warning"
                : "btn-outline-light"
            }`}
            onClick={() => { i18n.changeLanguage("en");
              localStorage.setItem("language", "en");
            }}
          >
            EN
          </button>

          {/* Print */}

          <button className="btn btn-outline-light me-3">
            <i className="fa-solid fa-print"></i>
          </button>

          {/* Notification */}

          <button className="btn btn-outline-light me-3">
            <i className="fa-solid fa-bell"></i>
          </button>

          {/* User */}

          <div className="d-flex align-items-center">

            <div
              className="bg-warning text-dark rounded-circle d-flex justify-content-center align-items-center fw-bold"
              style={{ width: "45px", height: "45px" }}
            >
              ب
            </div>

            <div className="ms-2 text-end">

              <h6 className="text-light mb-0">
                بيشوي
              </h6>

              <small className="text-secondary">
                {t("navbar.role")}
              </small>

            </div>

          </div>

        </div>

      </div>
    </nav>
  );
}