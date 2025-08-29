import { useState } from "react";

const initialRooms = [
  { number: 109, status: "Occupied", state: "Maintenance" },
  { number: 201, status: "Vacant", state: "Dirty" },
  { number: 202, status: "Occupied", state: "Cleaned" },
  { number: 203, status: "Vacant", state: "Maintenance" },
  { number: 204, status: "Occupied", state: "Dirty" },
  { number: 205, status: "Blocked", state: "Dirty" },
  { number: 206, status: "Vacant", state: "Cleaned" },
];

export default function HousekeepingPanel() {
  const [filter, setFilter] = useState("All");
  const [rooms, setRooms] = useState(initialRooms);
  const [editingRoom, setEditingRoom] = useState(null); // room number being edited
  const [editedState, setEditedState] = useState("");

  function handleFilterChange(e) {
    setFilter(e.target.value);
  }

  function startEdit(roomNumber, currentState) {
    setEditingRoom(roomNumber);
    setEditedState(currentState);
  }

  function cancelEdit() {
    setEditingRoom(null);
    setEditedState("");
  }

  function handleStateChange(e) {
    setEditedState(e.target.value);
  }

  function saveEdit(roomNumber) {
    setRooms(rooms.map(room => {
      if (room.number === roomNumber) {
        return { ...room, state: editedState };
      }
      return room;
    }));
    setEditingRoom(null);
    setEditedState("");
  }

  const filteredRooms =
    filter === "All" ? rooms : rooms.filter(room => room.state === filter);

  return (
    <div style={{
      maxWidth: 700,
      margin: "40px auto",
      padding: 20,
      border: "1px solid #ddd",
      borderRadius: 12,
      backgroundColor: "#fff",
      boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: 20, color: "#444" }}>Housekeeping Panel</h2>
      <label htmlFor="filterSelect" style={{ fontWeight: "600", marginRight: 10 }}>
        Filter by State:
      </label>
      <select
        id="filterSelect"
        value={filter}
        onChange={handleFilterChange}
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid #ccc",
          fontSize: 14,
          marginBottom: 20,
          minWidth: 140
        }}
      >
        <option value="All">All</option>
        <option value="Maintenance">Maintenance</option>
        <option value="Dirty">Dirty</option>
        <option value="Cleaned">Cleaned</option>
      </select>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f5f5f5" }}>
            <th style={thStyle}>Room Number</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Current State</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredRooms.map(room => (
            <tr key={room.number} style={{ borderBottom: "1px solid #eee" }}>
              <td style={tdStyle}>{room.number}</td>
              <td style={tdStyle}>{room.status}</td>
              <td style={tdStyle}>
                {editingRoom === room.number ? (
                  <select
                    value={editedState}
                    onChange={handleStateChange}
                    style={{
                      padding: "4px 8px",
                      borderRadius: 6,
                      border: "1px solid #ccc",
                      fontSize: 14
                    }}
                  >
                    <option value="Maintenance">Maintenance</option>
                    <option value="Dirty">Dirty</option>
                    <option value="Cleaned">Cleaned</option>
                  </select>
                ) : (
                  room.state
                )}
              </td>
              <td style={tdStyle}>
                {editingRoom === room.number ? (
                  <>
                    <button
                      onClick={() => saveEdit(room.number)}
                      style={buttonStyleSave}
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      style={buttonStyleCancel}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => startEdit(room.number, room.state)}
                    style={buttonStyleEdit}
                  >
                    Edit
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={() => alert("Changes saved (demo only).")}
        style={{
          marginTop: 20,
          backgroundColor: "#635bd2",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          padding: "10px 20px",
          fontWeight: "600",
          cursor: "pointer",
          float: "right"
        }}
      >
        Save Changes
      </button>
    </div>
  );
}

// Styles
const thStyle = {
  padding: "12px 8px",
  textAlign: "left",
  fontWeight: "600",
  fontSize: 14,
  color: "#555"
};

const tdStyle = {
  padding: "12px 8px",
  fontSize: 14,
  color: "#333"
};

const buttonStyleEdit = {
  backgroundColor: "#f0f0f0",
  border: "1px solid #ccc",
  borderRadius: 6,
  padding: "6px 12px",
  cursor: "pointer",
  fontWeight: "600",
  marginRight: 8
};

const buttonStyleSave = {
  backgroundColor: "#4caf50",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  padding: "6px 14px",
  fontWeight: "600",
  cursor: "pointer",
  marginRight: 8
};

const buttonStyleCancel = {
  backgroundColor: "#e53935",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  padding: "6px 14px",
  fontWeight: "600",
  cursor: "pointer"
};
