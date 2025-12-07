import React, { useState } from "react";
import api from "../api";
import { useLocation } from "react-router-dom";

export default function EnquiryForm({ productId: propProductId }) {
  const location = useLocation();
  const fromState = location.state || {};
  const productId = propProductId || fromState.productId || null;

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [msg, setMsg] = useState("");

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setMsg("Please fill required fields.");
      return;
    }
    try {
      await api.post("/api/enquiries", { product_id: productId, ...form });
      setMsg("Enquiry submitted successfully.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      setMsg("Failed to submit enquiry.");
    }
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <h3>Enquiry Form</h3>
      <label>Name</label>
      <input name="name" value={form.name} onChange={handleChange} required />
      <label>Email</label>
      <input name="email" type="email" value={form.email} onChange={handleChange} required />
      <label>Phone</label>
      <input name="phone" value={form.phone} onChange={handleChange} />
      <label>Message</label>
      <textarea name="message" value={form.message} onChange={handleChange} required />
      <button className="btn" type="submit">Submit</button>
      {msg && <p className="form-msg">{msg}</p>}
    </form>
  );
}
