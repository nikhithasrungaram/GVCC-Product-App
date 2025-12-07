import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import AdminEnquiries from "./pages/AdminEnquiries";
import EnquiryForm from "./pages/EnquiryForm";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/enquiry" element={<EnquiryForm />} />
        <Route path="/admin/enquiries" element={<AdminEnquiries />} />
      </Routes>
    </>
  );
}

export default App;
