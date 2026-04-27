import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  // Master Data State
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [customers, setCustomers] = useState([]);

  // Form State
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [nic, setNic] = useState("");
  const [mobiles, setMobiles] = useState([""]);

  // Address State
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/master/countries")
      .then((res) => setCountries(res.data));
    fetchCustomers();
  }, []);

  useEffect(() => {
    if (selectedCountry) {
      axios
        .get(`http://localhost:8080/api/master/cities/${selectedCountry}`)
        .then((res) => setCities(res.data));
    }
  }, [selectedCountry]);

  const fetchCustomers = () => {
    axios
      .get("http://localhost:8080/api/customers/list")
      .then((res) => setCustomers(res.data));
  };

  const handleSave = () => {
    // Validation
    if (!name || !dob || !nic) {
      alert("Please fill in Name, DOB, and NIC.");
      return;
    }

    const payload = {
      name,
      dob,
      nic,
      mobileNumbers: mobiles.filter((m) => m.trim() !== ""),
      addresses: [
        {
          addressLine1,
          addressLine2,
          cityId: parseInt(selectedCity),
          countryId: parseInt(selectedCountry),
        },
      ],
    };

    const request = editingId
      ? axios.put(`http://localhost:8080/api/customers/${editingId}`, payload)
      : axios.post("http://localhost:8080/api/customers/save", payload);

    request
      .then(() => {
        alert(editingId ? "Customer Updated!" : "Customer Registered!");
        resetForm();
      })
      .catch((err) =>
        alert("Error: " + err.response?.data?.message || "Failed to save"),
      );
  };

  const resetForm = () => {
    setName("");
    setDob("");
    setNic("");
    setMobiles([""]);
    setAddressLine1("");
    setAddressLine2("");
    setSelectedCountry("");
    setSelectedCity("");
    setEditingId(null);
    fetchCustomers();
  };

  const startEdit = (cust) => {
    setEditingId(cust.id);
    setName(cust.name);
    setDob(cust.dob ? cust.dob.split("T")[0] : "");
    setNic(cust.nic);
    setMobiles(cust.mobileNumbers?.length > 0 ? cust.mobileNumbers : [""]);

    if (cust.addresses?.length > 0) {
      const addr = cust.addresses[0];
      setAddressLine1(addr.addressLine1);
      setAddressLine2(addr.addressLine2);
      setSelectedCountry(addr.countryId || "");
      setSelectedCity(addr.cityId || "");
    }
  };

  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setIsUploading(true);
    axios
      .post("http://localhost:8080/api/customers/upload", formData)
      .then(() => {
        alert("Bulk processing complete!");
        fetchCustomers();
        e.target.value = null;
      })
      .catch((err) => alert("Upload failed: " + err.message))
      .finally(() => setIsUploading(false));
  };

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f4f7f6",
        minHeight: "100vh",
        fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>
        Customer Management System
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Form Section */}
        <div
          style={{
            backgroundColor: "#fff",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            width: "450px",
          }}
        >
          <h2
            style={{ borderBottom: "2px solid #3498db", paddingBottom: "10px" }}
          >
            {editingId ? "Edit Details" : "Registration"}
          </h2>

          <div className="form-group">
            <label>Full Name *</label>
            <input
              style={inputStyle}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
            />
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <div style={{ flex: 1 }}>
              <label>Date of Birth *</label>
              <input
                type="date"
                style={inputStyle}
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label>NIC Number *</label>
              <input
                style={inputStyle}
                value={nic}
                onChange={(e) => setNic(e.target.value)}
                placeholder="NIC Number"
              />
            </div>
          </div>

          <label>Mobile Numbers</label>
          {mobiles.map((m, index) => (
            <div key={index} style={{ display: "flex", marginBottom: "5px" }}>
              <input
                style={inputStyle}
                placeholder={`Number ${index + 1}`}
                value={m}
                onChange={(e) => {
                  const newM = [...mobiles];
                  newM[index] = e.target.value;
                  setMobiles(newM);
                }}
              />
            </div>
          ))}
          <button
            onClick={() => setMobiles([...mobiles, ""])}
            style={secondaryBtn}
          >
            + Add Mobile
          </button>

          <hr style={{ margin: "20px 0" }} />

          <label>Address Details</label>
          <input
            style={inputStyle}
            placeholder="Line 1"
            value={addressLine1}
            onChange={(e) => setAddressLine1(e.target.value)}
          />
          <input
            style={inputStyle}
            placeholder="Line 2"
            value={addressLine2}
            onChange={(e) => setAddressLine2(e.target.value)}
          />

          <div style={{ display: "flex", gap: "10px" }}>
            <select
              style={inputStyle}
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
            >
              <option value="">Country</option>
              {countries.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              style={inputStyle}
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              disabled={!selectedCountry}
            >
              <option value="">City</option>
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleSave} style={primaryBtn}>
            {editingId ? "Update Record" : "Register Customer"}
          </button>
          {editingId && (
            <button onClick={resetForm} style={cancelBtn}>
              Cancel
            </button>
          )}
        </div>

        {/* Bulk Operations Section */}
        <div
          style={{
            backgroundColor: "#fff",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            width: "450px",
            marginTop: "20px",
            borderLeft: "5px solid #9b59b6",
          }}
        >
          <h3 style={{ marginTop: 0, color: "#8e44ad" }}>
            Bulk Import / Update
          </h3>
          <p style={{ fontSize: "13px", color: "#666" }}>
            Upload an Excel file (.xlsx) to bulk create new customers or update
            existing ones by NIC.
          </p>

          <div style={{ marginTop: "15px" }}>
            <input
              type="file"
              onChange={handleFileUpload}
              accept=".xlsx"
              disabled={isUploading}
              style={{ fontSize: "14px" }}
            />
          </div>

          {isUploading && (
            <div
              style={{
                marginTop: "10px",
                color: "#3498db",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              Processing large file... please wait.
            </div>
          )}
        </div>

        {/* Table Section */}
        <div
          style={{
            flex: 1,
            minWidth: "600px",
            backgroundColor: "#fff",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{ borderBottom: "2px solid #2ecc71", paddingBottom: "10px" }}
          >
            Customer Records
          </h2>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "15px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#ecf0f1", textAlign: "left" }}>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>NIC</th>
                <th style={thStyle}>DOB</th>
                <th style={thStyle}>Contact</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((cust) => (
                <tr key={cust.id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={tdStyle}>{cust.name}</td>
                  <td style={tdStyle}>{cust.nic}</td>
                  <td style={tdStyle}>{cust.dob?.split("T")[0]}</td>
                  <td style={tdStyle}>{cust.mobileNumbers?.join(", ")}</td>
                  <td style={tdStyle}>
                    <button onClick={() => startEdit(cust)} style={editBtn}>
                      Edit
                    </button>
                    <button
                      onClick={() =>
                        axios
                          .delete(
                            `http://localhost:8080/api/customers/${cust.id}`,
                          )
                          .then(fetchCustomers)
                      }
                      style={deleteBtn}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Inline Styles for Professional Look
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
};
const primaryBtn = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#3498db",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
};
const secondaryBtn = {
  backgroundColor: "#95a5a6",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "12px",
  marginBottom: "10px",
};
const cancelBtn = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#e74c3c",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  marginTop: "5px",
};
const thStyle = { padding: "12px", borderBottom: "2px solid #ddd" };
const tdStyle = { padding: "10px" };
const editBtn = {
  backgroundColor: "#f1c40f",
  border: "none",
  padding: "5px 10px",
  borderRadius: "4px",
  cursor: "pointer",
  marginRight: "5px",
};
const deleteBtn = {
  backgroundColor: "#e74c3c",
  border: "none",
  padding: "5px 10px",
  borderRadius: "4px",
  color: "white",
  cursor: "pointer",
};

export default App;
