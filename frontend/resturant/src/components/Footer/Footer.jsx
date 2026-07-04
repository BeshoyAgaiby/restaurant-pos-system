import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

export default function Footer({ activeView, setActiveView }) {
    const { t } = useTranslation();

  return (
    <footer className="mt-4">
      <div className="container">
        <div className="footer-container rounded-4 shadow-sm d-flex justify-content-around align-items-center py-2">
          <button
            className={`btn footer-btn ${
              activeView === "orders" ? "active" : ""
            }`}
            onClick={() => setActiveView("orders")}
          >
            <i className="fa-solid fa-file-invoice"></i>
            <span>{t("footer.orders")}</span>
          </button>

          <button className="btn footer-btn">
            <i className="fa-solid fa-layer-group"></i>
            <span>{t("footer.categories")}</span>
          </button>

          <button className="btn footer-btn">
            <i className="fa-solid fa-box-open"></i>
            <span>{t("footer.products")}</span>
          </button>

          <button
            className={`btn footer-btn ${activeView === "pos" ? "active" : ""}`}
            onClick={() => setActiveView("pos")}
          >
            <i className="fa-solid fa-cart-shopping"></i>
            <span>{t("footer.pos")}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
