import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import Reservations from "./components/Reservations";
import CheckInForm from "./components/CheckInForm";
import Cashier from "./components/Cashier";
import BillGeneration from "./components/BillGeneration";
import AdvanceForm from "./components/AdvanceForm";
import TransactionForm from "./components/TransactionForm";
import ManageUsers from "./components/ManageUsers";
import ManageRooms from "./components/ManageRooms";
import AuditDates from "./components/AuditDates";
import ReportFilter from "./components/ReportFilter";
import HousekeepingPanel from "./components/HousekeepingPanel";

// Define role-based routes
const roleRoutes = {
  admin: [
    { path: "dashboard", element: <Dashboard /> },
    { path: "reservations", element: <Reservations /> },
    { path: "check-in", element: <CheckInForm /> },
    { path: "cashier", element: <Cashier /> },
    { path: "reports", element: <ReportFilter /> },
    { path: "housekeeping", element: <HousekeepingPanel /> },
    { path: "manage-users", element: <ManageUsers /> },
    { path: "manage-rooms", element: <ManageRooms /> },
    { path: "audit-dates", element: <AuditDates /> }
  ],
  manager: [
    { path: "dashboard", element: <Dashboard /> },
    { path: "reservations", element: <Reservations /> },
    { path: "check-in", element: <CheckInForm /> },
    { path: "cashier", element: <Cashier /> },
    { path: "reports", element: <ReportFilter /> },
    { path: "housekeeping", element: <HousekeepingPanel /> }
  ],
  accountant: [
    { path: "cashier", element: <Cashier /> },
    { path: "reports", element: <ReportFilter /> }
  ],
  receptionist: [
    { path: "dashboard", element: <Dashboard /> },
    { path: "reservations", element: <Reservations /> },
    { path: "check-in", element: <CheckInForm /> }
  ],
  housekeeping: [
    { path: "housekeeping", element: <HousekeepingPanel /> }
  ]
};

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null); // admin, manager, accountant, receptionist, housekeeping

  function handleLogin(userRole) {
    setRole(userRole);
    setLoggedIn(true);
  }

  function handleLogout() {
    setLoggedIn(false);
    setRole(null);
  }

  if (!loggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  // Get available routes for role, or empty if not set
  const allowedRoutes = roleRoutes[role] || [];
  // Fallback to first allowed route path for redirections
  const defaultPath = allowedRoutes.length > 0 ? allowedRoutes[0].path : "dashboard";

  return (
    <Router>
      <Routes>
        {/* Redirect /login to first allowed page */}
        <Route path="/login" element={<Navigate to={`/${defaultPath}`} replace />} />
        <Route path="/" element={<Layout role={role} onLogout={handleLogout} />}>
          {/* Redirect root path to first allowed page */}
          <Route index element={<Navigate to={`/${defaultPath}`} />} />
          {/* Render only routes allowed for this role */}
          {allowedRoutes.map(route => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {/* Other support routes accessible to admin and manager */}
          {["admin", "manager"].includes(role) && (
            <>
              <Route path="bill" element={<BillGeneration />} />
              <Route path="advances" element={<AdvanceForm />} />
              <Route path="transactions" element={<TransactionForm />} />
            </>
          )}
          {/* Catch-all redirects to first allowed page */}
          <Route path="*" element={<Navigate to={`/${defaultPath}`} replace />} />
        </Route>
        {/* Redirect all other unknown paths to login or dashboard */}
        <Route path="*" element={<Navigate to={loggedIn ? `/${defaultPath}` : "/login"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
