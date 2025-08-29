import React, { useState } from "react";

const ADVANCES = [
  { amount: 500, date: "2024-07-20", method: "Credit Card", note: "Partial room deposit for RES78901" },
  { amount: 200, date: "2024-07-22", method: "Cash", note: "Early check-in fee" },
  { amount: 150, date: "2024-07-23", method: "Bank Transfer", note: "Additional advance payment" },
];

const VACANT_ROOMS = ["101", "105", "106", "109", "201"];

export default function CheckInPage() {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        justifyContent: "space-between",
        maxWidth: 1120,
        margin: "24px 16px",
        flexWrap: "nowrap",
      }}
    >
      {/* Left - Check-In Form */}
      <div
        style={{
          flex: "0 0 65%",
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 1px 8px rgba(60,60,80,0.07)",
          padding: "24px 24px",
          minWidth: 0
        }}
      >
        <CheckInForm />
      </div>

      {/* Right - Advance Details */}
      <aside
        style={{
          flex: "0 0 32%",
          background: "#fafafb",
          borderRadius: 16,
          boxShadow: "0 1px 8px rgba(60,60,80,0.06)",
          padding: "28px 20px",
          height: "fit-content",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <AdvanceDetails />
      </aside>
    </div>
  );
}

function CheckInForm() {
  const [form, setForm] = useState({
    reservationNumber: "RES78901",
    folioNumber: "F253904",
    guestName: "Alice Wonderland",
    arrivalDate: "2024-07-25",
    departureDate: "2024-07-28",
    noOfDays: "3",
    persons: "2",
    mobile: "9876543210",
    rate: "150",
    gstIncluded: true,
    remarks: "Requires extra towels and quiet room.",
    roomNumber: "",
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(f =>
      type === "checkbox" ? { ...f, [name]: checked } : { ...f, [name]: value }
    );
  }

  function handleClear() {
    setForm({
      reservationNumber: "",
      folioNumber: "",
      guestName: "",
      arrivalDate: "",
      departureDate: "",
      noOfDays: "",
      persons: "",
      mobile: "",
      rate: "",
      gstIncluded: false,
      remarks: "",
      roomNumber: "",
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Guest Checked In!\n" + JSON.stringify(form, null, 2));
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 style={{ marginBottom: 12, fontSize: 22 }}>Check-In Guest</h1>
      <p style={{ color: "#6b6b6b", marginBottom: 26, fontSize: 14 }}>
        Process guest arrivals and update room statuses.
      </p>
      <h3 style={{ marginBottom: 24, fontWeight: 500 }}>Walk-In Guest</h3>

      <div style={gridStyle}>
        {[
          { label: "Reservation Number", name: "reservationNumber", type: "text" },
          { label: "Folio Number", name: "folioNumber", type: "text" },
          { label: "Guest Name", name: "guestName", type: "text" },
          { label: "Arrival Date", name: "arrivalDate", type: "date" },
          { label: "Departure Date", name: "departureDate", type: "date" },
          { label: "No of Days", name: "noOfDays", type: "number" },
          { label: "No of Persons", name: "persons", type: "number" },
          { label: "Mobile Number", name: "mobile", type: "tel" },
          { label: "Rate", name: "rate", type: "text" },
        ].map(({ label, name, type }, idx) => (
          <div style={fieldStyle} key={idx}>
            <label style={labelStyle}>{label}</label>
            <input
              style={inputStyle}
              name={name}
              value={form[name]}
              type={type || "text"}
              onChange={handleChange}
            />
          </div>
        ))}
      </div>

      {/* GST toggle */}
      <div style={{ display: "flex", alignItems: "center", margin: "22px 0" }}>
        <label
          style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 500 }}
        >
          <input
            type="checkbox"
            checked={form.gstIncluded}
            name="gstIncluded"
            onChange={handleChange}
            style={{
              appearance: "none",
              width: "44px",
              height: "24px",
              borderRadius: "12px",
              position: "relative",
              background: form.gstIncluded ? "#5754e8" : "#d4d4d4",
              transition: "background 0.2s",
              outline: "none",
              marginRight: "8px",
              cursor: "pointer",
            }}
          />
          <span>Including GST</span>
        </label>
      </div>

      {/* Remarks */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Remarks</label>
        <textarea
          style={{ ...inputStyle, height: "48px", resize: "vertical" }}
          name="remarks"
          value={form.remarks}
          onChange={handleChange}
          placeholder="Any special requests or notes"
        />
      </div>

      {/* Room Number */}
      <div style={{ marginBottom: 8 }}>
        <label style={{ ...labelStyle, fontWeight: 600 }}>
          Room Number <span style={{ color: "red" }}>*</span>
        </label>
        <select
          name="roomNumber"
          value={form.roomNumber}
          onChange={handleChange}
          style={{ ...inputStyle, appearance: "auto", background: "#fafafa" }}
          required
        >
          <option value="" disabled>
            Select a vacant room
          </option>
          {VACANT_ROOMS.map((room) => (
            <option key={room} value={room}>
              {room}
            </option>
          ))}
        </select>
      </div>

      <div style={{ color: "#888", fontSize: "13px", margin: "9px 0 22px 0" }}>
        Note: For walk-in guests, room status will automatically update to "OD (Occupied Dirty)" upon check-in.
      </div>

      <div style={{ display: "flex", gap: 14 }}>
        <button type="submit" style={checkinButtonStyle}>Check-In</button>
        <button type="button" onClick={handleClear} style={clearButtonStyle}>Clear</button>
      </div>
    </form>
  );
}

function AdvanceDetails() {
  return (
    <>
      <h2 style={{ fontSize: 20, margin: 0, fontWeight: 700 }}>Advance Details</h2>
      <div style={{ color: "#666", fontSize: 15, marginBottom: 22 }}>
        Payments recorded for this reservation or folio.
      </div>
      {ADVANCES.map((item, idx) => (
        <div
          key={idx}
          style={{
            marginBottom: 22,
            paddingBottom: 14,
            borderBottom: idx < ADVANCES.length - 1 ? "1px solid #ececec" : "none",
          }}
        >
          <div style={{ fontWeight: 600, color: "#635bd2", fontSize: 18, marginBottom: 2 }}>
            ${item.amount.toFixed(2)}
          </div>
          <div style={{ fontSize: 15, fontWeight: 500 }}>{item.method}</div>
          <div style={{ fontStyle: "italic", color: "#888", fontSize: 14 }}>
            {item.note}
          </div>
          <div style={{ fontSize: 14, color: "#aaa", marginTop: 6 }}>{item.date}</div>
        </div>
      ))}
    </>
  );
}

/* Shared Styles */
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "24px 20px",
  marginBottom: 12,
};

const fieldStyle = {
  display: "flex",
  flexDirection: "column",
};

const labelStyle = {
  marginBottom: 6,
  fontWeight: 500,
  fontSize: 15,
};

const inputStyle = {
  fontSize: "16px",
  padding: "11px 13px",
  borderRadius: "8px",
  border: "1px solid #e0e0e0",
  outline: "none",
  background: "#fff",
  marginBottom: 3,
};

const checkinButtonStyle = {
  background: "#5754e8",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  padding: "11px 23px",
  fontSize: "16px",
  fontWeight: 500,
  cursor: "pointer",
};

const clearButtonStyle = {
  background: "#f6f6f6",
  color: "#666",
  border: "none",
  borderRadius: "8px",
  padding: "11px 23px",
  fontSize: "16px",
  fontWeight: 500,
  cursor: "pointer",
};
