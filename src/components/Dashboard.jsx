import { useState } from "react";
import RoomCard from "./RoomCard";

const rooms = [
  { number: 101, status: "Occupied", guest: "Alice Smith", checkIn: "2024-05-10", checkOut: "2024-05-15" },
  { number: 102, status: "Vacant" },
  { number: 103, status: "Blocked", guest: "Maintenance", checkIn: "2024-05-08", checkOut: "2024-05-12" },
  { number: 104, status: "Occupied", guest: "Bob Johnson", checkIn: "2024-05-09", checkOut: "2024-05-14" },
  { number: 105, status: "Vacant" },
  { number: 106, status: "Vacant" },
  { number: 107, status: "Occupied", guest: "Charlie Brown", checkIn: "2024-05-11", checkOut: "2024-05-16" },
  { number: 108, status: "Blocked", guest: "Deep Cleaning", checkIn: "2024-05-07", checkOut: "2024-05-10" },
  { number: 109, status: "Vacant" },
  { number: 110, status: "Occupied", guest: "Eve Davis", checkIn: "2024-05-12", checkOut: "2024-05-17" },
  { number: 201, status: "Vacant" },
  { number: 202, status: "Occupied", guest: "Frank Green", checkIn: "2024-05-10", checkOut: "2024-05-13" }
];

export default function Dashboard() {
  // Pagination logic
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const roomsPerPage = 12;

  const filteredRooms = rooms.filter(room =>
    room.number.toString().includes(searchText) ||
    (room.status && room.status.toLowerCase().includes(searchText.toLowerCase()))
  );
  const pageCount = Math.ceil(filteredRooms.length / roomsPerPage);
  const shownRooms = filteredRooms.slice((page - 1) * roomsPerPage, page * roomsPerPage);

  function handleViewDetails(room) {
    alert(`Viewing details for Room ${room.number}`);
  }

  function handleCheckIn(room) {
    alert(`Check-in for Room ${room.number}`);
  }

  return (
    <div style={{ padding: 24, fontSize: "14px", maxWidth: 960, margin: "0 auto" }}>
      <h1 style={{ fontSize: "22px", fontWeight: 700, marginBottom: 20 }}>Dashboard Overview</h1>
      <div style={{
        display: "flex",
        gap: 20,
        marginBottom: 28,
        flexWrap: "wrap"
      }}>
        <StatCard label="Total Rooms" value={rooms.length} icon="🏨" />
        <StatCard label="Occupied" value={rooms.filter(r => r.status === "Occupied").length} icon="👤" />
        <StatCard label="Vacant" value={rooms.filter(r => r.status === "Vacant").length} icon="🧳" />
        <StatCard label="Blocked" value={rooms.filter(r => r.status === "Blocked").length} icon="🔒" />
      </div>
      <input
        type="text"
        placeholder="Search rooms by number or status..."
        value={searchText}
        onChange={e => { setSearchText(e.target.value); setPage(1); }}
        style={{
          width: "280px",
          padding: "8px 12px",
          fontSize: "14px",
          borderRadius: 6,
          border: "1px solid #ccc",
          marginBottom: 16,
          outline: "none",
          backgroundColor: "#fff"
        }}
      />
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
        gap: 18
      }}>
        {shownRooms.map(room => (
          <RoomCard
            room={room}
            key={room.number}
            onViewDetails={handleViewDetails}
            onCheckIn={handleCheckIn}
          />
        ))}
      </div>
      <div style={{ marginTop: 28, display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)} style={paginationBtnStyle}>&lt; Previous</button>
        <span style={{ fontSize: 15, color: "#666" }}>Page {page} of {pageCount}</span>
        <button disabled={page === pageCount} onClick={() => setPage(page + 1)} style={paginationBtnStyle}>Next &gt;</button>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div style={{
      background: "#fff",
      minWidth: 120,
      boxShadow: "0 1px 6px 0 rgba(0,0,0,0.08)",
      borderRadius: 12,
      padding: 14,
      textAlign: "left",
      fontSize: "14px"
    }}>
      <div style={{ fontSize: 18, fontWeight: 600 }}>{value}</div>
      <div>{label} {icon}</div>
    </div>
  );
}

const paginationBtnStyle = {
  backgroundColor: "#f6f6f6",
  border: "1px solid #ccc",
  borderRadius: 6,
  cursor: "pointer",
  fontSize: 14,
  padding: "7px 18px",
  minWidth: 90,
  color: "#333",
};
