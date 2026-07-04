import axios from "axios";
import { createContext, useState } from "react";
import toast from "react-hot-toast";

export const ApiContext = createContext();
export function ApiContextProvider(props) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null); 
  

  async function getProducts(categoryId = "") {
    setActiveCategory(categoryId);
    let { data } = await axios.get(
      `http://localhost:3000/products?categoryId=${categoryId}`,
    );
    setProducts(data.product);
    //console.log(data.product);
  }
  function createOrder(items) {
    return axios
      .post("http://localhost:3000/orders", { items })
      .then((res) => res.data)
      .catch((err) => console.log(err));
      toast.success("تم تسجيل الطلب بنجاح");
  }
  async function addCategory(values) {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("image", values.image);
    const {data}=await axios.post("http://localhost:3000/categories", formData);
    toast.success("تم إضافة التصنيف بنجاح");
      return data
  }
  async function updateCategory(values, categoryId) {
    const formData = new FormData();
    formData.append("name", values.name);
    if (values.image) {
        formData.append("image", values.image);
      }
    const {data}=await axios.put(`http://localhost:3000/categories/${categoryId}`, formData);
      return data
      toast.success("تم تعديل التصنيف بنجاح");
  }
  async function getAllCategories() {
    const { data } = await axios.get("http://localhost:3000/categories");
    setCategories(data.categories);
    return data
  }
  async function deleteCategory(categoryId) {
  try {
    const { data } = await axios.delete(
      `http://localhost:3000/categories/${categoryId}`
    );

    setCategories((prev) =>
      prev.filter((category) => category._id !== categoryId)
    );

    if (activeCategory === categoryId) {
      setActiveCategory(null);
      await getProducts();
    }
   toast.success("تم حذف التصنيف بنجاح");
    return data;
  } catch (err) {
    console.log(err.response?.data || err);
  }
  }
  async function addProduct(values) {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("price", values.price);
    formData.append("categoryId", values.categoryId);
    formData.append("imageCover", values.imageCover);
    const {data} =await axios.post('http://localhost:3000/products',formData)
    getProducts(activeCategory);
    toast.success("تم إضافة المنتج بنجاح");
    return data

  }
  
  async function deleteProduct(productId) {
    await axios.delete(`http://localhost:3000/products/${productId}`);
    setProducts((prev) =>
    prev.filter((product) => product._id !== productId)
  );
  }
  async function updateProduct(values, productId) {
    // console.log("activeCategory =", activeCategory);
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("price", values.price);
    formData.append("categoryId", values.categoryId);
    formData.append("imageCover", values.imageCover);
    const {data}=await axios.put(`http://localhost:3000/products/${productId}`, formData);
    await getProducts(activeCategory);
    toast.success("تم تعديل المنتج بنجاح");
    return data
  }
  async function getAllOrders() {
  try{
    const { data } = await axios.get("http://localhost:3000/orders");
    return data.orders; 
    }catch(err){
      console.log(err.response?.data || err);
    }
   
 }
 async function sendMessage(message) {
    try {
      const { data } = await axios.post("http://localhost:3000/chat", { message });
      return data;
    } catch (err) {
      console.log(err.response?.data || err);
    }
  }
  
  return (
    <ApiContext.Provider
      value={{getProducts, createOrder, products,
         addCategory,updateCategory,getAllCategories,categories,activeCategory,deleteCategory
         ,setActiveCategory,addProduct,deleteProduct,updateProduct,getAllOrders,sendMessage}}
    >
      {props.children}
    </ApiContext.Provider>
  );
}
