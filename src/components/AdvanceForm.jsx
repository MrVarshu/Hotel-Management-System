import React, { useState } from "react";

export default function AdvanceForm() {
  const [form, setForm] = useState({
    receiptNumber: "AUTO-GEN-5768",
    context: "",
    date: "2025-06-23",
    mode: "",
    amount: "0.00",
    details: "",
    narration: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleClear() {
    setForm({
      receiptNumber: "AUTO-GEN-5768",
      context: "",
      date: "2025-06-23",
      mode: "",
      amount: "0.00",
      details: "",
      narration: "",
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Advance Saved!");
  }

  return (
    <div
      style={{
        display: "flex",
        gap: 24,
        minWidth: 0,
        alignItems: "flex-start"
      }}
    >
      {/* Left: Form */}
      <form
        style={{
          flex: "1 1 380px",
          minWidth: 0,
        }}
        onSubmit={handleSubmit}
      >
        <h2 style={{ fontSize: "18px", margin: "0 0 14px 0" }}>Record New Advance</h2>
        <div style={gridStyle}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Receipt Number</label>
            <input value={form.receiptNumber} readOnly style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Reservation / Room / Bill Number</label>
            <select name="context" value={form.context} onChange={handleChange} style={inputStyle}>
              <option value="">Select context</option>
              <option value="reservation">Reservation</option>
              <option value="room">Room</option>
              <option value="bill">Bill</option>
            </select>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Date</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Mode of Payment</label>
            <select name="mode" value={form.mode} onChange={handleChange} style={inputStyle}>
              <option value="">Select mode</option>
              <option value="Cash">Cash</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Amount</label>
            <input name="amount" value={form.amount} onChange={handleChange} style={inputStyle} />
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <label style={labelStyle}>Details</label>
          <textarea
            name="details"
            value={form.details}
            onChange={handleChange}
            style={{ ...inputStyle, height: "32px" }}
            placeholder="Payment details..."
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <label style={labelStyle}>Narration</label>
          <textarea
            name="narration"
            value={form.narration}
            onChange={handleChange}
            style={{ ...inputStyle, height: "32px" }}
            placeholder="Additional notes..."
          />
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 18 }}>
          <button type="submit" style={saveButtonStyle}>
            Save Advance
          </button>
          <button type="button" onClick={handleClear} style={clearButtonStyle}>
            Clear Form
          </button>
        </div>
      </form>
      {/* Right: Summary */}
      <div
        style={{
          flex: "0 0 260px",
          background: "#fafafb",
          borderRadius: 12,
          padding: "20px 15px",
          minWidth: 220,
          maxWidth: 260,
          fontSize: "14px",
        }}
      >
        <h3 style={{ marginTop: 0, fontSize: "16px" }}>Summary of Advances</h3>
        <div style={{ marginBottom: 6 }}>
          Total Advances Today <b>Rs. 15,00</b>
        </div>
        <div style={{ marginBottom: 6 }}>
          Number of Transactions <b>5</b>
        </div>
        <div style={{ marginBottom: 6 }}>
          Avg. Advance Amount <b>Rs. 3,00</b>
        </div>
        <div style={{ marginBottom: 10 }}>
          Last Week Total <b>Rs. 58,50</b>
        </div>
        <div>
          <img
            src="https://via.placeholder.com/180x80?text=Chart"
            alt="Summary Chart"
            style={{ borderRadius: 8, width: "100%", height: "auto" }}
          />
        </div>
        <div style={{ color: "#888", fontSize: "12px", marginTop: 12 }}>
          Real-time data synchronization is active.
        </div>
      </div>
    </div>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "12px 10px",
  marginBottom: 6,
};

const fieldStyle = { display: "flex", flexDirection: "column" };

const labelStyle = { fontSize: "13px", marginBottom: 2 };

const inputStyle = {
  fontSize: "14px",
  padding: "7px 9px",
  borderRadius: "6px",
  border: "1px solid #e0e0e0",
  background: "#fff",
  marginBottom: 2,
};

const saveButtonStyle = {
  background: "#5754e8",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  padding: "9px 16px",
  fontSize: "14px",
  fontWeight: 500,
  cursor: "pointer",
};

const clearButtonStyle = {
  background: "#f6f6f6",
  color: "#666",
  border: "none",
  borderRadius: "6px",
  padding: "9px 16px",
  fontSize: "14px",
  fontWeight: 500,
  cursor: "pointer",
};

