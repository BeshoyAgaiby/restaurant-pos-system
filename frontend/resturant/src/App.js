import React from "react";
import "./App.css";
import Pos from "./components/POS/POS";
import { ApiContextProvider } from "./context/AppContext";
import { CartContextProvider } from "./context/CartContext";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from 'react-hot-toast';

export default function App() {
  return (
    <>
      <BrowserRouter>
        <ApiContextProvider>
          <CartContextProvider>
           <Toaster/>
            <Pos />
          </CartContextProvider>
        </ApiContextProvider>
      </BrowserRouter>
    </>
  );
}
