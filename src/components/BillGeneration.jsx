import React, { useState } from "react";

const BILL_DATA = {
  guest: {
    name: "Alice Wonderland",
    mobile: "+1 (555) 123-4567",
    roomNumber: "207",
    checkIn: "2024-03-10",
    checkOut: "2024-03-15",
  },
  expenses: [
    { account: "Room Charges", amount: 5000.0 },
    { account: "Restaurant Bill", amount: 1250.5 },
    { account: "Laundry Service", amount: 150.0 },
    { account: "Mini Bar", amount: 200.0 },
    { account: "Additional Services", amount: 300.0 },
  ],
  advances: [
    { receipt: "ADV001", mode: "Cash", amount: 2000.0 },
    { receipt: "ADV002", mode: "Credit Card", amount: 1500.0 },
  ],
};

export default function BillGeneration() {
  const [folioNumber, setFolioNumber] = useState("");
  const [sms, setSms] = useState(true);
  const [email, setEmail] = useState(true);

  const totalExpenses = BILL_DATA.expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalAdvances = BILL_DATA.advances.reduce((sum, a) => sum + a.amount, 0);
  const balance = totalExpenses - totalAdvances;

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", fontSize: "14px" }}>
      <h2 style={{ fontSize: "18px", marginBottom: 22 }}>Generate Guest Bill</h2>
      <div style={fieldStyle}>
        <label style={labelStyle}>Folio Number</label>
        <input
          value={folioNumber}
          onChange={(e) => setFolioNumber(e.target.value)}
          style={inputStyle}
          placeholder="Enter Folio Number"
        />
      </div>
      <div style={{ marginTop: 16 }}>
        <label style={{ ...labelStyle, fontWeight: 600 }}>Guest Details</label>
        <div>{BILL_DATA.guest.name}</div>
        <div>{BILL_DATA.guest.mobile}</div>
        <div>
          Room: {BILL_DATA.guest.roomNumber} (
          {BILL_DATA.guest.checkIn} - {BILL_DATA.guest.checkOut})
        </div>
      </div>
      <div style={{ marginTop: 22 }}>
        <label style={{ ...labelStyle, fontWeight: 600 }}>Expenses</label>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f7f7fc" }}>
              <th style={thStyle}>Account Head</th>
              <th style={thStyle}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {BILL_DATA.expenses.map((e, idx) => (
              <tr key={idx}>
                <td style={tdStyle}>{e.account}</td>
                <td style={tdStyle}>₹ {e.amount.toFixed(2)}</td>
              </tr>
            ))}
            <tr style={{ fontWeight: "bold", borderTop: "2px solid #ccc" }}>
              <td style={{ ...tdStyle, fontWeight: "bold" }}>Total</td>
              <td style={tdStyle}>₹ {totalExpenses.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 22 }}>
        <label style={{ ...labelStyle, fontWeight: 600 }}>Advances</label>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f7f7fc" }}>
              <th style={thStyle}>Receipt Number</th>
              <th style={thStyle}>Mode of Payment</th>
              <th style={thStyle}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {BILL_DATA.advances.map((a, idx) => (
              <tr key={idx}>
                <td style={tdStyle}>{a.receipt}</td>
                <td style={tdStyle}>{a.mode}</td>
                <td style={tdStyle}>₹ {a.amount.toFixed(2)}</td>
              </tr>
            ))}
            <tr style={{ fontWeight: "bold", borderTop: "2px solid #ccc" }}>
              <td colSpan={2} style={{ ...tdStyle, fontWeight: "bold" }}>
                Total Advances
              </td>
              <td style={tdStyle}>₹ {totalAdvances.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 22, fontWeight: 600, fontSize: "16px" }}>
        Balance Amount: ₹ {balance.toFixed(2)}
      </div>
      <div style={{ marginTop: 22, display: "flex", gap: 14 }}>
        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input
            type="checkbox"
            checked={sms}
            onChange={(e) => setSms(e.target.checked)}
          />
          Send SMS
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input
            type="checkbox"
            checked={email}
            onChange={(e) => setEmail(e.target.checked)}
          />
          Send Email
        </label>
      </div>
      <button style={saveButtonStyle} onClick={() => alert("Bill generated!")}>
        Generate Bill
      </button>
    </div>
  );
}

// Reuse styles for form fields
const fieldStyle = { display: "flex", flexDirection: "column", marginBottom: 10 };

const labelStyle = { fontSize: "13px", marginBottom: 4 };

const inputStyle = {
  fontSize: "14px",
  padding: "7px 9px",
  borderRadius: "6px",
  border: "1px solid #e0e0e0",
  background: "#fff",
};

const thStyle = {
  textAlign: "left",
  padding: "8px 12px",
  borderBottom: "1px solid #bbb",
  fontWeight: 600,
  fontSize: "14px",
};

const tdStyle = {
  padding: "8px 12px",
  borderBottom: "1px solid #ddd",
  fontSize: "14px",
};

const saveButtonStyle = {
  marginTop: 18,
  background: "#5754e8",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  padding: "10px 24px",
  fontSize: "15px",
  fontWeight: 600,
  cursor: "pointer",
};
