import React from "react";
import logo from "../assets/logo.png";
import avatar from "../assets/avatar.jpeg";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";

// All possible menu items
const menus = {
  dashboard: { name: "Dashboard", route: "/dashboard" },
  reservations: { name: "Reservations", route: "/reservations" },
  checkin: { name: "Check-In", route: "/check-in" },
  cashier: { name: "Cashier", route: "/cashier" },
  reports: { name: "Reports", route: "/reports" },
  housekeeping: { name: "Housekeeping", route: "/housekeeping" },
  manageUsers: { name: "Manage Users", route: "/manage-users" },
  manageRooms: { name: "Manage Rooms", route: "/manage-rooms" },
  auditDates: { name: "Audit Dates", route: "/audit-dates" }
};

// Role to menu mapping
const roleMenus = {
  admin: [
    menus.dashboard,
    menus.reservations,
    menus.checkin,
    menus.cashier,
    menus.reports,
    menus.housekeeping,
    menus.manageUsers,
    menus.manageRooms,
    menus.auditDates
  ],
  manager: [
    menus.dashboard,
    menus.reservations,
    menus.checkin,
    menus.cashier,
    menus.reports,
    menus.housekeeping
  ],
  accountant: [
    menus.cashier,
    menus.reports
  ],
  receptionist: [
    menus.dashboard,
    menus.reservations,
    menus.checkin
  ],
  housekeeping: [
    menus.housekeeping
  ]
};

export default function Layout({
  children,
  pageName = "",
  subtitle = "",
  role = "staff",
  onLogout
}) {
  const location = useLocation();
  const navigate = useNavigate();

  // Select correct menus
  const menuItems = roleMenus[role] || [];

  const activePath = menuItems.find(item =>
    location.pathname.startsWith(item.route)
  )?.route;

  function handleLogout() {
    if (onLogout) {
      onLogout();
    }
    navigate("/login");
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#fafafa" }}>
      {/* Top menu */}
      <header style={{
        height: 58,
        background: "#fff",
        borderBottom: "1px solid #ececec",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        userSelect: "none",
        width: "100%",
        boxSizing: "border-box"
      }}>
        {/* Logo and Site Name */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginRight: 20,
          maxWidth: 160,
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis"
        }}>
          <img src={logo} alt="Logo" style={{ width: 26, flexShrink: 0 }} />
          <span style={{
            fontWeight: 600,
            fontSize: 14,
            color: "#222"
          }}>
            Hotel Management
          </span>
        </div>
        {/* Navigation */}
        <nav style={{
          display: "flex",
          gap: 10,
          marginRight: 32,
          maxWidth: "calc(100vw - 280px)",
          overflowX: "auto",
          paddingBottom: 2,
          scrollbarWidth: "thin",
          background: "#fff"
        }}>
          {menuItems.map(item => (
            <Link
              key={item.name}
              to={item.route}
              style={{
                fontWeight: activePath === item.route ? 600 : 500,
                fontSize: 14.2,
                color: activePath === item.route ? "#635bd2" : "#333",
                textDecoration: "none",
                background: "none",
                border: "none",
                padding: "2px 6px",
                transition: "color 0.15s",
                whiteSpace: "nowrap"
              }}>
              {item.name}
            </Link>
          ))}
        </nav>
        <div style={{ flex: 1 }} />
        {/* Search, Logout, Bell, Avatar */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          minWidth: 0,
          maxWidth: "100%",
          overflow: "hidden"
        }}>
          {/* Search input */}
          <div style={{
            display: "flex",
            alignItems: "center",
            border: "1px solid #e2e2eb",
            borderRadius: 8,
            background: "#fafafa",
            padding: "0 10px 0 12px",
            height: 36,
            minWidth: 0,
            flexShrink: 1,
            maxWidth: 175,
            overflow: "hidden"
          }}>
            <span role="img" aria-label="search" style={{ color: "#aab", fontSize: 17, marginRight: 8 }}>🔍</span>
            <input type="search" placeholder="Search rooms..." style={{
              border: "none",
              background: "transparent",
              fontSize: 14.5,
              outline: "none",
              flex: 1,
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            }} />
          </div>
          {/* Logout button */}
          <button onClick={handleLogout} style={{
            background: "#fff",
            border: "1px solid #e2e2eb",
            color: "#222",
            fontWeight: 600,
            borderRadius: 8,
            padding: "7px 16px",
            fontSize: 15.5,
            cursor: "pointer",
            flexShrink: 0
          }}>
            Logout
          </button>
          {/* Notification bell */}
          <button style={{
            background: "none",
            border: "none",
            fontSize: 21,
            color: "#aaa",
            padding: "4px 6px",
            cursor: "pointer",
            flexShrink: 0
          }}>
            <span role="img" aria-label="bell">🔔</span>
          </button>
          {/* Avatar */}
          <img src={avatar} alt="Avatar"
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              objectFit: "cover",
              border: "1.5px solid #edeffa",
              flexShrink: 0
            }}
          />
        </div>
      </header>
      {/* Main layout: sidebar + content */}
      <div style={{ display: "flex", flexGrow: 1, overflow: "hidden" }}>
        {/* Sidebar */}
        <aside style={{
          width: 200,
          height: "100vh",
          background: "#fff",
          borderRight: "1px solid #ececec",
          paddingTop: 20,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
          overflow: "hidden"
        }}>
          <nav style={{ marginLeft: 16, overflowY: "auto", flexGrow: 1 }}>
            {menuItems.map(item => {
              const isActive = activePath === item.route;
              return (
                <Link key={item.name} to={item.route} style={{
                  display: "block",
                  padding: "10px 14px",
                  color: isActive ? "#5754e8" : "#444",
                  backgroundColor: isActive ? "#eef0fe" : "transparent",
                  borderRadius: 8,
                  fontWeight: isActive ? 600 : 400,
                  textDecoration: "none",
                  marginBottom: 5,
                  userSelect: "none"
                }}>
                  {item.name}
                </Link>
              );
            })}
          </nav>
          {/* User card */}
          <div style={{
            padding: "16px 14px",
            borderTop: "1px solid #ececec",
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexShrink: 0
          }}>
            <img src={avatar} alt="Avatar" style={{ width: 36, borderRadius: "50%" }} />
            <div style={{ userSelect: "none" }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>John Doe</div>
              <div style={{ color: "#888", fontSize: 13 }}>{role === "admin" ? "Admin" : "Staff"}</div>
            </div>
          </div>
        </aside>
        {/* Main content */}
        <main style={{
          flexGrow: 1,
          overflowY: "auto",
          padding: "16px 16px",
          boxSizing: "border-box"
        }}>
          {pageName && (
            <>
              <h1 style={{ margin: "0 0 10px 0", fontWeight: 700 }}>{pageName}</h1>
              {subtitle && <p style={{ color: "#777", marginBottom: 28 }}>{subtitle}</p>}
            </>
          )}
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            {children || <Outlet />}
          </div>
        </main>
      </div>
    </div>
  );
}
