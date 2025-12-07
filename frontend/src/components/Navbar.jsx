import React from "react";
import { Link } from "react-router-dom";
import "./../App.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">GVCC Products</Link>
        <div className="nav-links">
          <Link to="/">Products</Link>
          <Link to="/enquiry">Enquiry</Link>
          <Link to="/admin/enquiries">Admin</Link>
        </div>
      </div>
    </nav>
  );
}
