const users = [
  { id: "admin001", role: "Admin", status: "Active" },
  { id: "cashier_b", role: "Cashier", status: "Active" },
  { id: "housekeep_cC", role: "Housekeeping", status: "Inactive" },
  { id: "res_desk_d", role: "Reservations", status: "Active" },
  { id: "night_audit", role: "Admin", status: "Active" },
  { id: "front_desk_e", role: "Check-In", status: "Active" },
];

export default function UserManagement() {
  return (
    <div>
      <h3>User Accounts</h3>
      <table>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.role}</td>
              <td>{u.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button>Add User</button>
    </div>
  );
}
