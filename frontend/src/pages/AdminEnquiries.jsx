import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    api.get("/enquiries")
      .then(res => setEnquiries(res.data.enquiries || res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1>Admin - Enquiries</h1>
      {enquiries.length === 0 ? <p>No enquiries.</p> : (
        <table className="enquiry-table">
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Product</th><th>Message</th><th>Date</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map(e => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.phone}</td>
                <td>{e.product_name || e.product_id}</td>
                <td>{e.message}</td>
                <td>{new Date(e.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
