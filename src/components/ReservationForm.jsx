import React, { useState } from "react";

// Utility to generate random reservation number (for demo)
function generateReservationNumber() {
  return "RES" + Math.floor(1000 + Math.random() * 9000);
}

export default function ReservationForm() {
  // State
  const [reservationNumber] = useState(generateReservationNumber());
  const [form, setForm] = useState({
    guestName: "",
    arrivalDate: "",
    departureDate: "",
    persons: "",
    rooms: "",
    rate: "",
    mobile: "",
    email: "",
    gst: "",
    remarks: ""
  });

  // Handlers
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleClear() {
    setForm({
      guestName: "",
      arrivalDate: "",
      departureDate: "",
      persons: "",
      rooms: "",
      rate: "",
      mobile: "",
      email: "",
      gst: "",
      remarks: ""
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Reservation Saved!\n" + JSON.stringify({ reservationNumber, ...form }, null, 2));
    // Add real API call as needed
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 720, fontSize: "14px" }}>
      <h2 style={{ fontSize: "18px", marginBottom: 20 }}>Create Reservation</h2>
      <div style={gridStyle}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Reservation Number</label>
          <input
            value={reservationNumber}
            readOnly
            style={inputStyle}
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Guest Name</label>
          <input
            name="guestName"
            value={form.guestName}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Arrival Date</label>
          <input
            type="date"
            name="arrivalDate"
            value={form.arrivalDate}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Departure Date</label>
          <input
            type="date"
            name="departureDate"
            value={form.departureDate}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Number of Persons</label>
          <input
            type="number"
            name="persons"
            value={form.persons}
            onChange={handleChange}
            style={inputStyle}
            min="1"
            required
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Rooms</label>
          <input
            name="rooms"
            value={form.rooms}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Rate</label>
          <input
            name="rate"
            value={form.rate}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Mobile</label>
          <input
            name="mobile"
            type="tel"
            value={form.mobile}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>GST</label>
          <input
            name="gst"
            value={form.gst}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Remarks</label>
          <textarea
            name="remarks"
            value={form.remarks}
            onChange={handleChange}
            style={{ ...inputStyle, height: '50px', resize: 'vertical' }}
            placeholder="Additional remarks"
          />
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 22 }}>
        <button type="submit" style={saveButtonStyle}>Save Reservation</button>
        <button type="button" onClick={handleClear} style={clearButtonStyle}>Clear Form</button>
      </div>
    </form>
  );
}

// Styles
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "12px 12px",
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
