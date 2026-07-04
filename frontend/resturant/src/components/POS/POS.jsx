import React, { useState } from "react";
import Category from "../Category/Category";
import Product from "../Product/Product";
import OrderItem from "../OrderItem/OrderItem";
import Modal from "../Modals/Modals"
import AddCategoryForm from "../../Forms/AddCategoryForm";
import AddProductForm from "../../Forms/AddProductForm";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import Orders from "../Orders/Orders";
import OrderDetails from "../OrderDetails/OrderDetails";
import ChatBot from "../ChatBot/ChatBot";

export default function Pos() {
  const [modalType, setModalType] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [confirmData, setConfirmData] = useState(null);
  const [activeView, setActiveView] = useState("pos");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showChat,setShowChat]=useState(false);
  return <>
   <Navbar/>
   {activeView === "pos" && (
   <div className="container-fluid mt-5">
   <div className="row min-vh-100">
    <div className="col-2 card-main mb-3 ">
      <Category setModalType={setModalType} setSelectedCategory={setSelectedCategory} setConfirmData={setConfirmData} />
    </div>
    <div className="col-6">
      <Product setModalType={setModalType} setSelectedProduct={setSelectedProduct} setConfirmData={setConfirmData}/>
    </div>

    <div className="col-4">
      <OrderItem/>
    </div>

  </div>
</div>)}
<Footer activeView={activeView} setActiveView={setActiveView}/>
 {activeView === "orders" && <Orders setSelectedOrder={setSelectedOrder} setModalType={setModalType} />}


{modalType === "addCategory" && (
  <Modal onClose={() => setModalType(null)}>
    <AddCategoryForm
      mode="add"
      onClose={() => setModalType(null)}
    />
  </Modal>
)}

{modalType === "editCategory" && (
  <Modal onClose={() => setModalType(null)}>
    <AddCategoryForm
      mode="edit"
      category={selectedCategory}
      onClose={() => setModalType(null)}
    />
  </Modal>
)}



{modalType === "addProduct" && (
        <Modal onClose={() => setModalType(null)}>
          <AddProductForm
            mode="add"
            onClose={() => setModalType(null)}
          />
        </Modal>
      )}

{modalType === "editProduct" && (
        <Modal onClose={() => setModalType(null)}>
          <AddProductForm
            mode="edit"
            product={selectedProduct}
            onClose={() => setModalType(null)}
          />
        </Modal>
  )}

{modalType === "confirmDelete" && (
        <Modal onClose={() => setModalType(null)}>
          <ConfirmModal
            title={confirmData?.title}
            message={confirmData?.message}
            onConfirm={confirmData?.onConfirm}
            onClose={() => setModalType(null)}
          />
        </Modal>
)}
{modalType === "orderDetails" && (
  <Modal onClose={() => setModalType(null)}>
    <OrderDetails
      order={selectedOrder}
      onClose={() => setModalType(null)}
    />
  </Modal>
)}
<ChatBot
  showChat={showChat}
  setShowChat={setShowChat}
/>
  
  </>;
}
