import { createContext, useState } from "react";
import toast from "react-hot-toast";

export const CartContext = createContext();

export function CartContextProvider({ children }) {
  const [cart, setCart] = useState([]);
  function addToCart(product) {
    const existingProduct = cart.find((item) => item._id === product._id);

    if (existingProduct) {
      const updatedCart = cart.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );

      setCart(updatedCart);
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
      toast.success("تم إضافة المنتج إلى السلة بنجاح");
    }

   // console.log(cart);
  }
const totalPrice = cart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);
function clearCart() {
  setCart([]);
  toast.success("تم مسح السلة بنجاح");
}

function removeFromCart(productId) {
  setCart((prevCart) =>
    prevCart.filter((item) => item._id !== productId)
  );
  toast.success("تم حذف المنتج من السلة بنجاح");
}

function increaseQuantity(productId) {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item._id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
  toast.success("تم زيادة الكمية بنجاح");
}
function decreaseQuantity(productId) {
  setCart((prevCart) =>
    prevCart
      .map((item) =>
        item._id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
  toast.success("تم تقليل الكمية بنجاح");
}

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, totalPrice,clearCart,removeFromCart,increaseQuantity,decreaseQuantity }}>
      {children}
    </CartContext.Provider>
  );
}
