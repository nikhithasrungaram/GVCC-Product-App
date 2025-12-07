import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import EnquiryForm from "./EnquiryForm";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="detail-row">
        <img src={product.image_url || "https://via.placeholder.com/600x400"} alt={product.name} className="detail-img" />
        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="short">{product.short_desc}</p>
          <p className="long">{product.long_desc}</p>
          <p className="price">₹ {product.price}</p>

          <EnquiryForm productId={product.id} />
          <p><Link to="/">← Back to products</Link></p>
        </div>
      </div>
    </div>
  );
}
