const reservations = [
  { id: "RES-001", guest: "Alice Johnson", room: 101, checkIn: "2024-07-20", checkOut: "2024-07-25", status: "Checked In" },
  { id: "RES-002", guest: "Bob Williams", room: 203, checkIn: "2024-07-22", checkOut: "2024-07-24", status: "Confirmed" },
  // ...
];

export default function ReservationList({ onEdit }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
      <thead>
        <tr style={{ background: "#f7f7fc" }}>
          <th style={thStyle}>Resv. No</th>
          <th style={thStyle}>Guest Name</th>
          <th style={thStyle}>Room</th>
          <th style={thStyle}>Check-in</th>
          <th style={thStyle}>Check-out</th>
          <th style={thStyle}>Status</th>
          <th style={thStyle}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {reservations.map((r) => (
          <tr key={r.id}>
            <td style={tdStyle}>{r.id}</td>
            <td style={tdStyle}>{r.guest}</td>
            <td style={tdStyle}>{r.room}</td>
            <td style={tdStyle}>{r.checkIn}</td>
            <td style={tdStyle}>{r.checkOut}</td>
            <td style={tdStyle}>{r.status}</td>
            <td style={tdStyle}>
              <button 
                style={editBtnStyle} 
                onClick={() => onEdit && onEdit(r)}
                aria-label={`Edit reservation ${r.id}`}
              >
                ✏️
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Styles for reservation list
const thStyle = {
  textAlign: "left",
  padding: "10px 16px",
  borderBottom: "1px solid #ddd",
  fontWeight: 600,
};

const tdStyle = {
  padding: "10px 16px",
  borderBottom: "1px solid #eee",
};

const editBtnStyle = {
  background: "none",
  border: "none",
  color: "#5754e8",
  cursor: "pointer",
  fontSize: 18,
  padding: "2px 6px",
};
