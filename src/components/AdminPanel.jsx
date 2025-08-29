import React from "react";

// ----- Demo Data -----
const users = [
  { id: "admin001", role: "Admin", status: "Active" },
  { id: "cashier_b", role: "Cashier", status: "Active" },
  { id: "housekeep_c", role: "Housekeeping", status: "Inactive" },
  { id: "res_desk_d", role: "Reservations", status: "Active" },
  { id: "night_audit", role: "Admin", status: "Active" },
  { id: "front_desk_e", role: "Check-In", status: "Active" },
];

export default function AdminPanelPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#fafafa",
      padding: "32px 0",
    }}>
      <div style={{
        maxWidth: 960,
        margin: "0 auto",
        padding: "0 18px",
      }}>
        {/* Header */}
        <h1 style={{
          textAlign: "center",
          fontWeight: 700,
          fontSize: 32,
          margin: 0
        }}>Admin Panel</h1>
        <div style={{
          textAlign: "center",
          marginTop: 8,
          marginBottom: 32,
          color: "#888",
          fontSize: 17,
        }}>
          Manage user accounts, room inventory, and audit dates for the hotel system.
        </div>
        
        {/* Tabs */}
        <div style={{
          display: "flex",
          gap: 16,
          marginBottom: 24,
        }}>
          <button style={{
            ...tabBtnStyle,
            background: "#635bd2",
            color: "#fff"
          }}>Manage Users</button>
          <button style={tabBtnStyle}>Manage Rooms</button>
          <button style={tabBtnStyle}>Audit Dates</button>
        </div>
        
        {/* Main Card */}
        <div style={{
          border: "1px solid #eee",
          borderRadius: 13,
          background: "#fff",
          boxShadow: "0 1px 12px rgba(60,60,80,0.05)",
          padding: "0 0 22px 0",
        }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #f2f2f2",
            padding: "18px 32px 11px 32px"
          }}>
            <h2 style={{
              margin: 0,
              fontWeight: 700,
              fontSize: 19
            }}>Manage Users</h2>
            <button style={{
              background: "#635bd2",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: 8,
              border: "none",
              fontWeight: 600,
              fontSize: 16,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 7
            }}>
              <span style={{ fontSize: 20, lineHeight: 1 }}>＋</span>
              Add User
            </button>
          </div>
          {/* Table */}
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#fff",
          }}>
            <thead>
              <tr style={{ background: "#f7f7fc" }}>
                <th style={thStyle}>User ID</th>
                <th style={thStyle}>Role</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td style={tdStyle}>{user.id}</td>
                  <td style={tdStyle}>{user.role}</td>
                  <td style={{
                    ...tdStyle,
                    fontWeight: 600,
                    color: user.status === "Active" ? "#248b35" : "#b62626",
                  }}>
                    {user.status}
                  </td>
                  <td style={tdStyle}>
                    <button style={iconBtnStyle}><span role="img" aria-label="edit">✏️</span></button>
                    <button style={iconDeleteBtnStyle}><span role="img" aria-label="delete">🗑️</span></button>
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

// --- Style helpers ---
const tabBtnStyle = {
  background: "#f5f6fe",
  border: "none",
  borderRadius: 8,
  padding: "13px 26px",
  fontWeight: 600,
  fontSize: 15.5,
  color: "#444",
  cursor: "pointer",
};

const thStyle = {
  textAlign: "left",
  padding: "10px 20px",
  fontWeight: 700,
  fontSize: 15.5,
  borderBottom: "1px solid #ebecec",
};

const tdStyle = {
  padding: "10px 20px",
  fontSize: 15.3,
  borderBottom: "1px solid #f0f0f0",
  background: "#fff",
};

const iconBtnStyle = {
  background: "#fff",
  border: "1px solid #c6c6db",
  borderRadius: 7,
  padding: "7px 10px",
  fontSize: 15,
  cursor: "pointer",
  marginRight: 6,
  transition: "background 0.11s",
  color: "#4a4a9d"
};
const iconDeleteBtnStyle = {
  ...iconBtnStyle,
  background: "#c23737",
  border: "none",
  color: "#fff",
  marginRight: 0
};
